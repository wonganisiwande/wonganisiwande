import AVFoundation
// enc in out videoBitrate : H.264 High, short side 720, AAC 96k, fast start
let a=CommandLine.arguments
let s=AVURLAsset(url:URL(fileURLWithPath:a[1])); let br=Int(a[3])!
let out=URL(fileURLWithPath:a[2]); try? FileManager.default.removeItem(at:out)
let vt=s.tracks(withMediaType:.video).first!
let r=CGRect(origin:.zero,size:vt.naturalSize).applying(vt.preferredTransform)
let w=abs(r.width),h=abs(r.height); let k=min(1,720/min(w,h))
let W=Int((w*k/2).rounded())*2, H=Int((h*k/2).rounded())*2
let comp=AVMutableVideoComposition(propertiesOf:s)
comp.renderSize=CGSize(width:W,height:H); comp.frameDuration=CMTime(value:1,timescale:30)

// HDR phone footage goes through a colour conversion to Rec. 709. Everything else
// has its pixels copied straight across and only resized, because converting a
// clip graded at another gamma makes it come out darker than the original.
let ext=(vt.formatDescriptions.first.map{ CMFormatDescriptionGetExtensions($0 as! CMFormatDescription) as? [String:Any] } ?? nil) ?? [:]
let tf="\(ext["CVImageBufferTransferFunction"] ?? "")"
let hdr=tf.contains("2100") || tf.contains("2084")
if hdr { comp.colorPrimaries=AVVideoColorPrimaries_ITU_R_709_2; comp.colorTransferFunction=AVVideoTransferFunction_ITU_R_709_2; comp.colorYCbCrMatrix=AVVideoYCbCrMatrix_ITU_R_709_2 }
let ins=AVMutableVideoCompositionInstruction(); ins.timeRange=CMTimeRange(start:.zero,duration:s.duration)
let l=AVMutableVideoCompositionLayerInstruction(assetTrack:vt)
l.setTransform(vt.preferredTransform.concatenating(CGAffineTransform(translationX:-r.minX,y:-r.minY)).concatenating(CGAffineTransform(scaleX:CGFloat(W)/w,y:CGFloat(H)/h)),at:.zero)
ins.layerInstructions=[l]; comp.instructions=[ins]
let rd=try! AVAssetReader(asset:s), wr=try! AVAssetWriter(outputURL:out,fileType:.mp4); wr.shouldOptimizeForNetworkUse=true
let px=[kCVPixelBufferPixelFormatTypeKey as String:kCVPixelFormatType_420YpCbCr8BiPlanarVideoRange]
let vo:AVAssetReaderOutput
if hdr { let c=AVAssetReaderVideoCompositionOutput(videoTracks:[vt],videoSettings:px); c.videoComposition=comp; vo=c } else { vo=AVAssetReaderTrackOutput(track:vt,outputSettings:px) }
rd.add(vo)
let side=abs(vt.preferredTransform.b)==1 // shot on its side; keep the rotation as a flag
let eW = !hdr && side ? H : W, eH = !hdr && side ? W : H
let vi=AVAssetWriterInput(mediaType:.video,outputSettings:[AVVideoCodecKey:AVVideoCodecType.h264,AVVideoWidthKey:eW,AVVideoHeightKey:eH,
  AVVideoColorPropertiesKey:[AVVideoColorPrimariesKey:AVVideoColorPrimaries_ITU_R_709_2,AVVideoTransferFunctionKey:AVVideoTransferFunction_ITU_R_709_2,AVVideoYCbCrMatrixKey:AVVideoYCbCrMatrix_ITU_R_709_2],
  AVVideoCompressionPropertiesKey:[AVVideoAverageBitRateKey:br,AVVideoProfileLevelKey:AVVideoProfileLevelH264HighAutoLevel,AVVideoMaxKeyFrameIntervalDurationKey:4]])
if !hdr { vi.transform=vt.preferredTransform }
wr.add(vi)
var pairs:[(AVAssetReaderOutput,AVAssetWriterInput)]=[(vo,vi)]
let at=s.tracks(withMediaType:.audio)
if !at.isEmpty { let ao=AVAssetReaderAudioMixOutput(audioTracks:at,audioSettings:[AVFormatIDKey:kAudioFormatLinearPCM]); rd.add(ao)
 let ai=AVAssetWriterInput(mediaType:.audio,outputSettings:[AVFormatIDKey:kAudioFormatMPEG4AAC,AVNumberOfChannelsKey:2,AVSampleRateKey:44100,AVEncoderBitRateKey:96000]); wr.add(ai); pairs.append((ao,ai)) }
guard rd.startReading(), wr.startWriting() else { print("FAIL",rd.error ?? wr.error as Any); exit(1) }
wr.startSession(atSourceTime:.zero); let g=DispatchGroup()
for (i,(o,inp)) in pairs.enumerated() { g.enter(); inp.requestMediaDataWhenReady(on:DispatchQueue(label:"q\(i)")) { while inp.isReadyForMoreMediaData { if let b0=o.copyNextSampleBuffer(){
  var b=b0
  if !hdr, let img=CMSampleBufferGetImageBuffer(b0) { // relabel, never re-grade
    CVBufferRemoveAttachment(img,kCVImageBufferGammaLevelKey); CVBufferRemoveAttachment(img,kCVImageBufferCGColorSpaceKey)
    CVBufferSetAttachment(img,kCVImageBufferTransferFunctionKey,kCVImageBufferTransferFunction_ITU_R_709_2,.shouldPropagate)
    var tm=CMSampleTimingInfo(); CMSampleBufferGetSampleTimingInfo(b0,at:0,timingInfoOut:&tm)
    var fd:CMVideoFormatDescription?; CMVideoFormatDescriptionCreateForImageBuffer(allocator:nil,imageBuffer:img,formatDescriptionOut:&fd)
    var nb:CMSampleBuffer?; CMSampleBufferCreateReadyWithImageBuffer(allocator:nil,imageBuffer:img,formatDescription:fd!,sampleTiming:&tm,sampleBufferOut:&nb); if let nb { b=nb } }
   if !inp.append(b){ inp.markAsFinished(); g.leave(); return } } else { inp.markAsFinished(); g.leave(); return } } } }
g.wait(); let sem=DispatchSemaphore(value:0); wr.finishWriting{sem.signal()}; sem.wait()
if rd.status == .failed || wr.status != .completed { print("FAIL",rd.error as Any,wr.error as Any); exit(1) }
print("ok",out.lastPathComponent,"\(W)x\(H)",Int(CMTimeGetSeconds(s.duration)),"s",(try! FileManager.default.attributesOfItem(atPath:out.path)[.size] as! Int)/1_000_000,"MB")

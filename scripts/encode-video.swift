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
comp.colorPrimaries=AVVideoColorPrimaries_ITU_R_709_2; comp.colorTransferFunction=AVVideoTransferFunction_ITU_R_709_2; comp.colorYCbCrMatrix=AVVideoYCbCrMatrix_ITU_R_709_2
let ins=AVMutableVideoCompositionInstruction(); ins.timeRange=CMTimeRange(start:.zero,duration:s.duration)
let l=AVMutableVideoCompositionLayerInstruction(assetTrack:vt)
l.setTransform(vt.preferredTransform.concatenating(CGAffineTransform(translationX:-r.minX,y:-r.minY)).concatenating(CGAffineTransform(scaleX:CGFloat(W)/w,y:CGFloat(H)/h)),at:.zero)
ins.layerInstructions=[l]; comp.instructions=[ins]
let rd=try! AVAssetReader(asset:s), wr=try! AVAssetWriter(outputURL:out,fileType:.mp4); wr.shouldOptimizeForNetworkUse=true
let vo=AVAssetReaderVideoCompositionOutput(videoTracks:[vt],videoSettings:[kCVPixelBufferPixelFormatTypeKey as String:kCVPixelFormatType_420YpCbCr8BiPlanarVideoRange]); vo.videoComposition=comp; rd.add(vo)
let vi=AVAssetWriterInput(mediaType:.video,outputSettings:[AVVideoCodecKey:AVVideoCodecType.h264,AVVideoWidthKey:W,AVVideoHeightKey:H,AVVideoCompressionPropertiesKey:[AVVideoAverageBitRateKey:br,AVVideoProfileLevelKey:AVVideoProfileLevelH264HighAutoLevel,AVVideoMaxKeyFrameIntervalDurationKey:4]]); wr.add(vi)
var pairs:[(AVAssetReaderOutput,AVAssetWriterInput)]=[(vo,vi)]
let at=s.tracks(withMediaType:.audio)
if !at.isEmpty { let ao=AVAssetReaderAudioMixOutput(audioTracks:at,audioSettings:[AVFormatIDKey:kAudioFormatLinearPCM]); rd.add(ao)
 let ai=AVAssetWriterInput(mediaType:.audio,outputSettings:[AVFormatIDKey:kAudioFormatMPEG4AAC,AVNumberOfChannelsKey:2,AVSampleRateKey:44100,AVEncoderBitRateKey:96000]); wr.add(ai); pairs.append((ao,ai)) }
guard rd.startReading(), wr.startWriting() else { print("FAIL",rd.error ?? wr.error as Any); exit(1) }
wr.startSession(atSourceTime:.zero); let g=DispatchGroup()
for (i,(o,inp)) in pairs.enumerated() { g.enter(); inp.requestMediaDataWhenReady(on:DispatchQueue(label:"q\(i)")) { while inp.isReadyForMoreMediaData { if let b=o.copyNextSampleBuffer(){ if !inp.append(b){ inp.markAsFinished(); g.leave(); return } } else { inp.markAsFinished(); g.leave(); return } } } }
g.wait(); let sem=DispatchSemaphore(value:0); wr.finishWriting{sem.signal()}; sem.wait()
if rd.status == .failed || wr.status != .completed { print("FAIL",rd.error as Any,wr.error as Any); exit(1) }
print("ok",out.lastPathComponent,"\(W)x\(H)",Int(CMTimeGetSeconds(s.duration)),"s",(try! FileManager.default.attributesOfItem(atPath:out.path)[.size] as! Int)/1_000_000,"MB")

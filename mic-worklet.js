// passes on the microphone and, in step with it, the app's own sound
class MicTap extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(1024);this.y=new Float32Array(1024);this.n=0}
 process(i){const x=i[0]&&i[0][0],r=i[1]&&i[1][0];if(x){this.b.set(x,this.n);if(r)this.y.set(r,this.n);else this.y.fill(0,this.n,this.n+x.length);this.n+=x.length;if(this.n>=1024){this.port.postMessage({x:this.b.slice(0),y:this.y.slice(0),t:currentTime+x.length/sampleRate});this.n=0}}return true}}
registerProcessor('mic-tap',MicTap);

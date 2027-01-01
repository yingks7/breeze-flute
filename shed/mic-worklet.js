class MicTap extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(1024);this.n=0}
 process(i){const x=i[0]&&i[0][0];if(x){this.b.set(x,this.n);this.n+=x.length;if(this.n>=1024){this.port.postMessage({x:this.b.slice(0,this.n),t:currentTime+x.length/sampleRate});this.n=0}}return true}}
registerProcessor('mic-tap',MicTap);

import { PollyClient, SynthesizeSpeechCommand } from '@aws-sdk/client-polly';

export const ConvertTextToSpeech = async (text,expertName,language) => {
const pollyClient = new PollyClient({
    region: 'us-east-2',
    credentials: {
        accessKeyId: "AKIASDFJ5OJUPEFD2VP2",
        secretAccessKey: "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",
    },
})

const command=new SynthesizeSpeechCommand({
    Text:text,
    OutputFormat:'mp3',
    VoiceId:expertName
})

try{
const {AudioStream} = await pollyClient.send(command)
const audioArrayBuffer = await AudioStream.transformToByteArray();
const audioBlob= new Blob([audioArrayBuffer],{type:'audio/mp3'})

const audioUrl = URL.createObjectURL(audioBlob);

return audioUrl

}catch(e){
  console.log(e);
  
}
}
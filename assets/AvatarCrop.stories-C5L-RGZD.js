import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Q as t,fn as n}from"./iframe-Ch26IyVN.js";import{n as r,t as i}from"./Button-CYwTjD20.js";import{n as a,t as o}from"./AvatarCrop-DFmPDWM0.js";var s,c,l,u;function d(){return(d=e((()=>{t(),a(),r(),s=async()=>{let e=document.createElement(`canvas`);e.width=480,e.height=320;let t=e.getContext(`2d`);if(t){let e=t.createLinearGradient(0,0,480,320);e.addColorStop(0,`#24796f`),e.addColorStop(1,`#586581`),t.fillStyle=e,t.fillRect(0,0,480,320),t.fillStyle=`#ffffff`,t.font=`bold 72px system-ui`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`M`,240,160)}let n=await new Promise(t=>e.toBlob(t,`image/png`));return new File([n??new Blob],`sample-avatar.png`,{type:`image/png`})},c={title:`Overlays/AvatarCrop`,component:o,tags:[`autodocs`]},l={args:{file:new File([],`sample-avatar.png`,{type:`image/png`})},render:()=>({components:{AvatarCrop:o,Button:i},setup(){let e=n(),t=n(``);return{file:e,preview:t,openDemo:async()=>{e.value=await s()},onConfirm:n=>{t.value=`data:image/png;base64,${n}`,e.value=void 0}}},template:`
      <div class="grid gap-4">
        <Button @click="openDemo">打开头像裁剪器</Button>
        <img v-if="preview" :src="preview" alt="裁剪结果" class="size-20 rounded-full border border-line" />
        <AvatarCrop v-if="file" :file="file" drag-hint="拖动图片调整位置，滚轮或滑块缩放" reset-label="重置" @cancel="file = undefined" @confirm="onConfirm" />
      </div>
    `})},u=[`Default`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: { file: new File([], 'sample-avatar.png', { type: 'image/png' }) },
  render: () => ({
    components: { AvatarCrop, Button },
    setup() {
      const file = ref<File>()
      const preview = ref('')
      const openDemo = async () => { file.value = await createSampleFile() }
      const onConfirm = (base64: string) => { preview.value = \`data:image/png;base64,\${base64}\`; file.value = undefined }
      return { file, preview, openDemo, onConfirm }
    },
    template: \`
      <div class="grid gap-4">
        <Button @click="openDemo">打开头像裁剪器</Button>
        <img v-if="preview" :src="preview" alt="裁剪结果" class="size-20 rounded-full border border-line" />
        <AvatarCrop v-if="file" :file="file" drag-hint="拖动图片调整位置，滚轮或滑块缩放" reset-label="重置" @cancel="file = undefined" @confirm="onConfirm" />
      </div>
    \`,
  }),
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Default,u as __namedExportsOrder,c as default};
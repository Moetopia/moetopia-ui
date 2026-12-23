import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Q as t,fn as n,nr as r,tr as i}from"./iframe-Ch26IyVN.js";import{n as a,t as o}from"./RadioGroup-DLsyX2x_.js";var s,c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{i(),t(),a(),r(),{expect:s,userEvent:c,waitFor:l,within:u}=__STORYBOOK_MODULE_TEST__,d={title:`Controls/RadioGroup`,component:o,tags:[`autodocs`],args:{label:`资料可见性`,options:[{value:`private`,label:`仅自己`},{value:`public`,label:`公开`},{value:`team`,label:`仅团队`,disabled:!0}]},render:e=>({components:{RadioGroup:o},setup:()=>({args:e,value:n(`private`)}),template:`<div class="max-w-sm"><RadioGroup v-bind="args" v-model="value" /></div>`})},f={},p={args:{disabled:!0}},m={args:{variant:`segmented`},play:async({canvasElement:e})=>{let t=u(e),n=c.setup(),r=t.getByRole(`radio`,{name:`仅自己`});await n.click(r),await s(r).toBeChecked(),await n.keyboard(`{ArrowRight>}`),await l(()=>s(t.getByRole(`radio`,{name:`公开`})).toBeChecked()),await n.keyboard(`{/ArrowRight}`),await s(t.getByRole(`radio`,{name:`仅团队`})).toBeDisabled(),await n.keyboard(`{ArrowRight>}`),await l(()=>s(r).toBeChecked()),await n.keyboard(`{/ArrowRight}`),await s(t.queryByRole(`tab`)).toBeNull()}},h={args:{variant:`pills`}},g={args:{variant:`segmented`,disabled:!0}},_={args:{variant:`pills`,options:[{value:`private`,label:`默认只向自己显示的私人书架`,description:`不会公开购买信息`},{value:`public`,label:`向所有访问者公开选定内容`}]},decorators:[()=>({template:`<div style="width: 280px; max-width: 100%"><story /></div>`})]},v=[`Default`,`Disabled`,`Segmented`,`Pills`,`SegmentedDisabled`,`LongLabels`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{ args: { disabled: true } }`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { variant: 'segmented' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const user = userEvent.setup()
    const privateOption = canvas.getByRole('radio', { name: '仅自己' })
    await user.click(privateOption)
    await expect(privateOption).toBeChecked()
    await user.keyboard('{ArrowRight>}')
    await waitFor(() => expect(canvas.getByRole('radio', { name: '公开' })).toBeChecked())
    await user.keyboard('{/ArrowRight}')
    await expect(canvas.getByRole('radio', { name: '仅团队' })).toBeDisabled()
    await user.keyboard('{ArrowRight>}')
    await waitFor(() => expect(privateOption).toBeChecked())
    await user.keyboard('{/ArrowRight}')
    await expect(canvas.queryByRole('tab')).toBeNull()
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ args: { variant: 'pills' } }`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ args: { variant: 'segmented', disabled: true } }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: { variant: 'pills', options: [{ value: 'private', label: '默认只向自己显示的私人书架', description: '不会公开购买信息' }, { value: 'public', label: '向所有访问者公开选定内容' }] },
  decorators: [() => ({ template: '<div style="width: 280px; max-width: 100%"><story /></div>' })],
}`,..._.parameters?.docs?.source}}}})))()}y();export{f as Default,p as Disabled,_ as LongLabels,h as Pills,m as Segmented,g as SegmentedDisabled,v as __namedExportsOrder,d as default};
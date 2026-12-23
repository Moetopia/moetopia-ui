import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Q as t,fn as n,nr as r,tr as i}from"./iframe-Dtdh7-OG.js";import{n as a,t as o}from"./StarRating-VIw6KJQW.js";var s,c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{i(),t(),a(),r(),{expect:s,userEvent:c,waitFor:l,within:u}=__STORYBOOK_MODULE_TEST__,d={title:`Controls/StarRating`,component:o,tags:[`autodocs`],args:{label:`评分`,max:10,modelValue:null},render:e=>({components:{StarRating:o},setup:()=>({args:e,value:n(e.modelValue)}),template:`<div class="max-w-lg"><StarRating v-bind="args" v-model="value" /><output aria-label="评分值">{{ value === null ? "null" : value }}</output></div>`})},f={play:async({canvasElement:e})=>{let t=u(e),n=t.getAllByRole(`radio`),r=c.setup();await s(t.getByRole(`status`,{name:`评分值`})).toHaveTextContent(`null`),await r.click(n[4]),await s(n[4]).toBeChecked(),await r.keyboard(`{ArrowRight>}`),await l(()=>s(n[5]).toBeChecked()),await r.keyboard(`{/ArrowRight}`),await s(t.getByRole(`status`,{name:`评分值`})).toHaveTextContent(`6`),await r.click(t.getByRole(`button`,{name:`清除评分`})),await s(t.getByRole(`status`,{name:`评分值`})).toHaveTextContent(`null`),await l(()=>s(n[0]).toHaveFocus()),await s(t.queryByRole(`radio`,{checked:!0})).toBeNull()}},p={args:{max:5,modelValue:3,valueLabel:(e,t)=>`${e} of ${t} stars`,emptyLabel:`Unrated`,clearLabel:`Clear rating`,label:`Rating`}},m={args:{modelValue:7,disabled:!0},play:async({canvasElement:e})=>{let t=u(e);for(let e of t.getAllByRole(`radio`))await s(e).toBeDisabled();await s(t.getByRole(`button`,{name:`清除评分`})).toBeDisabled(),await s(t.getByRole(`status`,{name:`评分值`})).toHaveTextContent(`7`)}},h={args:{modelValue:8,readonly:!0},play:async({canvasElement:e})=>{let t=u(e);await s(t.getByRole(`img`,{name:`评分: 8 / 10`})).toBeVisible(),await s(t.queryByRole(`radio`)).toBeNull(),await s(t.queryByRole(`button`)).toBeNull()}},g={args:{modelValue:11}},_={decorators:[()=>({template:`<div style="width: 280px; max-width: 100%"><story /></div>`})]},v=[`Default`,`FiveStars`,`Disabled`,`Readonly`,`InvalidValue`,`Narrow`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const stars = canvas.getAllByRole('radio')
    const user = userEvent.setup()
    await expect(canvas.getByRole('status', { name: '评分值' })).toHaveTextContent('null')
    await user.click(stars[4]!)
    await expect(stars[4]!).toBeChecked()
    await user.keyboard('{ArrowRight>}')
    await waitFor(() => expect(stars[5]!).toBeChecked())
    await user.keyboard('{/ArrowRight}')
    await expect(canvas.getByRole('status', { name: '评分值' })).toHaveTextContent('6')
    await user.click(canvas.getByRole('button', { name: '清除评分' }))
    await expect(canvas.getByRole('status', { name: '评分值' })).toHaveTextContent('null')
    await waitFor(() => expect(stars[0]!).toHaveFocus())
    await expect(canvas.queryByRole('radio', { checked: true })).toBeNull()
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{ args: { max: 5, modelValue: 3, valueLabel: (value, max) => `${value} of ${max} stars`, emptyLabel: 'Unrated', clearLabel: 'Clear rating', label: 'Rating' } }",...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { modelValue: 7, disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const radio of canvas.getAllByRole('radio')) await expect(radio).toBeDisabled()
    await expect(canvas.getByRole('button', { name: '清除评分' })).toBeDisabled()
    await expect(canvas.getByRole('status', { name: '评分值' })).toHaveTextContent('7')
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: { modelValue: 8, readonly: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('img', { name: '评分: 8 / 10' })).toBeVisible()
    await expect(canvas.queryByRole('radio')).toBeNull()
    await expect(canvas.queryByRole('button')).toBeNull()
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ args: { modelValue: 11 } }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ decorators: [() => ({ template: '<div style="width: 280px; max-width: 100%"><story /></div>' })] }`,..._.parameters?.docs?.source}}}})))()}y();export{f as Default,m as Disabled,p as FiveStars,g as InvalidValue,_ as Narrow,h as Readonly,v as __namedExportsOrder,d as default};
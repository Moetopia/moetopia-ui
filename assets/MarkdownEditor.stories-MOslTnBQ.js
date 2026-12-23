import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Q as t,fn as n,nr as r,tr as i}from"./iframe-Dtdh7-OG.js";import{n as a,t as o}from"./Button-D_1Bo80J.js";import{n as s,t as c}from"./MarkdownEditor-DGuNy4hk.js";var l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{i(),t(),s(),a(),r(),{expect:l,fireEvent:u,userEvent:d,waitFor:f,within:p}=__STORYBOOK_MODULE_TEST__,m=[{key:`intro`,label:`Introduction`,description:`入门文档`},{key:`guide`,label:`Guide`,description:`使用指南`}],h=async({query:e})=>({items:m.filter(t=>!e||t.label.toLowerCase().includes(e.toLowerCase()))}),g={title:`Content/MarkdownEditor`,component:c,tags:[`autodocs`],args:{label:`正文`,modelValue:`Hello world`,debounceMs:0,entityKinds:[{key:`docs`,label:`引用文档`}],searchEntities:h,serializeEntity:(e,t)=>`[[${t}:${e.key}]] `},render:e=>({components:{MarkdownEditor:c},setup:()=>({args:e,source:n(e.modelValue)}),template:`<MarkdownEditor v-bind="args" v-model="source"><template #preview="{ source: text }"><p data-testid="injected-preview">{{ text }}</p></template></MarkdownEditor>`})},_={play:async({canvasElement:e})=>{let t=p(e),n=d.setup(),r=t.getByRole(`textbox`,{name:`正文`});r.focus(),r.setSelectionRange(6,11),await u.select(r),await n.click(t.getByRole(`button`,{name:`加粗`})),await f(()=>l(r).toHaveValue(`Hello **world**`)),await l(r).toHaveFocus(),await n.click(t.getByRole(`radio`,{name:`预览`})),await f(()=>l(t.queryByRole(`textbox`,{name:`正文`})).toBeNull()),await l(t.getByTestId(`injected-preview`)).toHaveTextContent(`Hello **world**`)}},v={args:{modelValue:`before after`},play:async({canvasElement:e})=>{let t=p(e),n=d.setup(),r=t.getByRole(`textbox`,{name:`正文`});r.focus(),r.setSelectionRange(7,7),await u.select(r),await n.click(t.getByRole(`button`,{name:`引用文档`}));let i=t.getByRole(`combobox`,{name:`搜索引用`});await f(()=>l(t.getAllByRole(`option`)).toHaveLength(2)),await l(i).toHaveFocus(),await u.keyDown(i,{key:`Enter`,isComposing:!0}),await l(i).toBeVisible(),await n.keyboard(`{ArrowDown}{Enter}`),await f(()=>l(r).toHaveValue(`before [[docs:guide]] after`)),await l(r).toHaveFocus(),await l(t.queryByRole(`combobox`)).toBeNull()}},y={render:e=>({components:{MarkdownEditor:c},setup(){let t=0;return{args:e,source:n(`保留原文`),search:async()=>{if(++t===1)throw Error(`secret-must-not-be-displayed`);return{items:m}}}},template:`<MarkdownEditor v-bind="args" v-model="source" :search-entities="search" />`}),play:async({canvasElement:e})=>{let t=p(e),n=d.setup();await n.click(t.getByRole(`button`,{name:`引用文档`})),await f(()=>l(t.getByRole(`alert`)).toHaveTextContent(`搜索失败`)),await l(t.queryByText(`secret-must-not-be-displayed`)).toBeNull(),await n.click(t.getByRole(`button`,{name:`重试`})),await f(()=>l(t.getAllByRole(`option`)).toHaveLength(2)),await n.click(t.getByRole(`button`,{name:`关闭搜索`})),await f(()=>l(t.getByRole(`button`,{name:`引用文档`})).toHaveFocus()),await l(t.getByRole(`textbox`,{name:`正文`})).toHaveValue(`保留原文`)}},b={render:e=>({components:{MarkdownEditor:c},setup(){let t=n([]),r=n([]),i=n(0);return{args:e,source:n(`正文保持`),search:async({query:e,signal:n})=>(r.value.push(e),n.addEventListener(`abort`,()=>i.value++,{once:!0}),await new Promise(t=>setTimeout(t,e===`slow`?120:5)),t.value.push(e),{items:[{key:e||`initial`,label:e||`initial`}]}),completed:t,started:r,aborted:i}},template:`<MarkdownEditor v-bind="args" v-model="source" :search-entities="search" /><output aria-label="已开始查询">{{ started.join(",") }}</output><output aria-label="已完成查询">{{ completed.join(",") }}</output><output aria-label="已取消请求">{{ aborted }}</output>`}),play:async({canvasElement:e})=>{let t=p(e),n=d.setup();await n.click(t.getByRole(`button`,{name:`引用文档`}));let r=t.getByRole(`combobox`);await n.type(r,`slow`),await f(()=>l(t.getByRole(`status`,{name:`已开始查询`})).toHaveTextContent(`slow`)),await f(()=>l(t.getByRole(`status`,{name:`已取消请求`})).not.toHaveTextContent(`0`)),await n.clear(r),await n.type(r,`fast`),await f(()=>l(t.getByRole(`option`,{name:`fast`})).toBeVisible()),await f(()=>l(t.getByRole(`status`,{name:`已完成查询`})).toHaveTextContent(`slow`)),await l(t.queryByRole(`option`,{name:`slow`})).toBeNull(),await n.keyboard(`{Escape}`),await f(()=>l(t.queryByRole(`combobox`)).toBeNull()),await l(t.getByRole(`textbox`,{name:`正文`})).toHaveValue(`正文保持`)}},x={args:{searchEntities:async({cursor:e})=>e?{items:m}:{items:m.slice(0,1),nextCursor:`next`}},play:async({canvasElement:e})=>{let t=p(e),n=d.setup();await n.click(t.getByRole(`button`,{name:`引用文档`})),await f(()=>l(t.getAllByRole(`option`)).toHaveLength(1)),await n.click(t.getByRole(`button`,{name:`加载更多`})),await f(()=>l(t.getAllByRole(`option`)).toHaveLength(2)),await l(t.queryByRole(`button`,{name:`加载更多`})).toBeNull()}},S={render:e=>({components:{MarkdownEditor:c,Button:o},setup:()=>({args:e,source:n(`初始正文`)}),template:`<MarkdownEditor v-bind="args" v-model="source" /><Button @click="source = '服务器新正文'">外部更新正文</Button>`}),play:async({canvasElement:e})=>{let t=p(e),n=d.setup();await n.click(t.getByRole(`button`,{name:`引用文档`})),await f(()=>l(t.getAllByRole(`option`)).toHaveLength(2)),await n.click(t.getByRole(`button`,{name:`外部更新正文`})),await f(()=>l(t.queryByRole(`combobox`)).toBeNull()),await l(t.getByRole(`textbox`,{name:`正文`})).toHaveValue(`服务器新正文`)}},C={args:{searchEntities:async()=>({items:[]})}},w={render:e=>({components:{MarkdownEditor:c,Button:o},setup(){let t=n(!0),r=n(0),i=n(0);return{args:e,visible:t,started:r,aborted:i,submits:n(0),search:({signal:e})=>new Promise(t=>{r.value++,e.addEventListener(`abort`,()=>{i.value++,t({items:[]})},{once:!0})})}},template:`<form @submit.prevent="submits++"><MarkdownEditor v-if="visible" v-bind="args" :search-entities="search" /><Button @click="visible = false">移除编辑器</Button></form><output aria-label="请求已开始">{{ started }}</output><output aria-label="请求已取消">{{ aborted }}</output><output aria-label="表单提交次数">{{ submits }}</output>`}),play:async({canvasElement:e})=>{let t=p(e),n=d.setup();await n.click(t.getByRole(`button`,{name:`引用文档`})),await f(()=>l(t.getByRole(`status`,{name:`请求已开始`})).toHaveTextContent(`1`));let r=t.getByRole(`combobox`);await n.keyboard(`{Enter}`),await l(t.getByRole(`status`,{name:`表单提交次数`})).toHaveTextContent(`0`),await u.keyDown(r,{key:`Escape`,isComposing:!0}),await l(r).toBeVisible(),await n.click(t.getByRole(`button`,{name:`移除编辑器`})),await f(()=>l(t.getByRole(`status`,{name:`请求已取消`})).toHaveTextContent(`1`)),await l(t.queryByRole(`combobox`)).toBeNull()}},T={args:{serializeEntity:()=>{throw Error(`secret-must-not-be-displayed`)}},play:async({canvasElement:e})=>{let t=p(e),n=d.setup();await n.click(t.getByRole(`button`,{name:`引用文档`})),await f(()=>l(t.getAllByRole(`option`)).toHaveLength(2)),await n.keyboard(`{Enter}`),await f(()=>l(t.getByRole(`alert`)).toHaveTextContent(`无法插入所选引用`)),await l(t.getByRole(`textbox`,{name:`正文`})).toHaveValue(`Hello world`),await l(t.queryByText(`secret-must-not-be-displayed`)).toBeNull()}},E={args:{readonly:!0}},D={args:{disabled:!0}},O={args:{modelValue:`<img src=x onerror="alert(1)"> **纯文本**`,entityKinds:[]},render:e=>({components:{MarkdownEditor:c},setup:()=>({args:e}),template:`<MarkdownEditor v-bind="args" />`})},k={decorators:[()=>({template:`<div style="width:280px;max-width:100%"><story /></div>`})]},A=[`Default`,`EntityInjection`,`ErrorAndRetry`,`AsyncSafety`,`Pagination`,`ExternalUpdate`,`Empty`,`Lifecycle`,`SerializeFailure`,`Readonly`,`Disabled`,`SafeFallback`,`Narrow`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const user = userEvent.setup()
    const source = canvas.getByRole('textbox', { name: '正文' }) as HTMLTextAreaElement
    source.focus()
    source.setSelectionRange(6, 11)
    await fireEvent.select(source)
    await user.click(canvas.getByRole('button', { name: '加粗' }))
    await waitFor(() => expect(source).toHaveValue('Hello **world**'))
    await expect(source).toHaveFocus()
    await user.click(canvas.getByRole('radio', { name: '预览' }))
    await waitFor(() => expect(canvas.queryByRole('textbox', { name: '正文' })).toBeNull())
    await expect(canvas.getByTestId('injected-preview')).toHaveTextContent('Hello **world**')
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: { modelValue: 'before after' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const user = userEvent.setup()
    const source = canvas.getByRole('textbox', { name: '正文' }) as HTMLTextAreaElement
    source.focus(); source.setSelectionRange(7, 7)
    await fireEvent.select(source)
    await user.click(canvas.getByRole('button', { name: '引用文档' }))
    const input = canvas.getByRole('combobox', { name: '搜索引用' })
    await waitFor(() => expect(canvas.getAllByRole('option')).toHaveLength(2))
    await expect(input).toHaveFocus()
    await fireEvent.keyDown(input, { key: 'Enter', isComposing: true })
    await expect(input).toBeVisible()
    await user.keyboard('{ArrowDown}{Enter}')
    await waitFor(() => expect(source).toHaveValue('before [[docs:guide]] after'))
    await expect(source).toHaveFocus()
    await expect(canvas.queryByRole('combobox')).toBeNull()
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: { MarkdownEditor },
    setup() { let attempts = 0; return { args, source: ref('保留原文'), search: async () => { if (++attempts === 1) throw new Error('secret-must-not-be-displayed'); return { items: entities } } } },
    template: '<MarkdownEditor v-bind="args" v-model="source" :search-entities="search" />',
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const user = userEvent.setup()
    await user.click(canvas.getByRole('button', { name: '引用文档' }))
    await waitFor(() => expect(canvas.getByRole('alert')).toHaveTextContent('搜索失败'))
    await expect(canvas.queryByText('secret-must-not-be-displayed')).toBeNull()
    await user.click(canvas.getByRole('button', { name: '重试' }))
    await waitFor(() => expect(canvas.getAllByRole('option')).toHaveLength(2))
    await user.click(canvas.getByRole('button', { name: '关闭搜索' }))
    await waitFor(() => expect(canvas.getByRole('button', { name: '引用文档' })).toHaveFocus())
    await expect(canvas.getByRole('textbox', { name: '正文' })).toHaveValue('保留原文')
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: { MarkdownEditor },
    setup() {
      const completed = ref<string[]>([])
      const started = ref<string[]>([])
      const aborted = ref(0)
      const search: MoeEditorEntitySearch = async ({ query, signal }) => {
        started.value.push(query)
        signal.addEventListener('abort', () => aborted.value++, { once: true })
        await new Promise(resolve => setTimeout(resolve, query === 'slow' ? 120 : 5))
        completed.value.push(query)
        return { items: [{ key: query || 'initial', label: query || 'initial' }] }
      }
      return { args, source: ref('正文保持'), search, completed, started, aborted }
    },
    template: '<MarkdownEditor v-bind="args" v-model="source" :search-entities="search" /><output aria-label="已开始查询">{{ started.join(",") }}</output><output aria-label="已完成查询">{{ completed.join(",") }}</output><output aria-label="已取消请求">{{ aborted }}</output>',
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const user = userEvent.setup()
    await user.click(canvas.getByRole('button', { name: '引用文档' }))
    const input = canvas.getByRole('combobox')
    await user.type(input, 'slow')
    await waitFor(() => expect(canvas.getByRole('status', { name: '已开始查询' })).toHaveTextContent('slow'))
    await waitFor(() => expect(canvas.getByRole('status', { name: '已取消请求' })).not.toHaveTextContent('0'))
    await user.clear(input)
    await user.type(input, 'fast')
    await waitFor(() => expect(canvas.getByRole('option', { name: 'fast' })).toBeVisible())
    await waitFor(() => expect(canvas.getByRole('status', { name: '已完成查询' })).toHaveTextContent('slow'))
    await expect(canvas.queryByRole('option', { name: 'slow' })).toBeNull()
    await user.keyboard('{Escape}')
    await waitFor(() => expect(canvas.queryByRole('combobox')).toBeNull())
    await expect(canvas.getByRole('textbox', { name: '正文' })).toHaveValue('正文保持')
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: { searchEntities: async ({ cursor }) => cursor ? { items: entities } : { items: entities.slice(0, 1), nextCursor: 'next' } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const user = userEvent.setup()
    await user.click(canvas.getByRole('button', { name: '引用文档' }))
    await waitFor(() => expect(canvas.getAllByRole('option')).toHaveLength(1))
    await user.click(canvas.getByRole('button', { name: '加载更多' }))
    await waitFor(() => expect(canvas.getAllByRole('option')).toHaveLength(2))
    await expect(canvas.queryByRole('button', { name: '加载更多' })).toBeNull()
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: { MarkdownEditor, Button }, setup: () => ({ args, source: ref('初始正文') }),
    template: '<MarkdownEditor v-bind="args" v-model="source" /><Button @click="source = \\'服务器新正文\\'">外部更新正文</Button>',
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const user = userEvent.setup()
    await user.click(canvas.getByRole('button', { name: '引用文档' }))
    await waitFor(() => expect(canvas.getAllByRole('option')).toHaveLength(2))
    await user.click(canvas.getByRole('button', { name: '外部更新正文' }))
    await waitFor(() => expect(canvas.queryByRole('combobox')).toBeNull())
    await expect(canvas.getByRole('textbox', { name: '正文' })).toHaveValue('服务器新正文')
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{ args: { searchEntities: async () => ({ items: [] }) } }`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: { MarkdownEditor, Button },
    setup() {
      const visible = ref(true)
      const started = ref(0)
      const aborted = ref(0)
      const submits = ref(0)
      const search: MoeEditorEntitySearch = ({ signal }) => new Promise(resolve => {
        started.value++
        signal.addEventListener('abort', () => { aborted.value++; resolve({ items: [] }) }, { once: true })
      })
      return { args, visible, started, aborted, submits, search }
    },
    template: '<form @submit.prevent="submits++"><MarkdownEditor v-if="visible" v-bind="args" :search-entities="search" /><Button @click="visible = false">移除编辑器</Button></form><output aria-label="请求已开始">{{ started }}</output><output aria-label="请求已取消">{{ aborted }}</output><output aria-label="表单提交次数">{{ submits }}</output>',
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const user = userEvent.setup()
    await user.click(canvas.getByRole('button', { name: '引用文档' }))
    await waitFor(() => expect(canvas.getByRole('status', { name: '请求已开始' })).toHaveTextContent('1'))
    const input = canvas.getByRole('combobox')
    await user.keyboard('{Enter}')
    await expect(canvas.getByRole('status', { name: '表单提交次数' })).toHaveTextContent('0')
    await fireEvent.keyDown(input, { key: 'Escape', isComposing: true })
    await expect(input).toBeVisible()
    await user.click(canvas.getByRole('button', { name: '移除编辑器' }))
    await waitFor(() => expect(canvas.getByRole('status', { name: '请求已取消' })).toHaveTextContent('1'))
    await expect(canvas.queryByRole('combobox')).toBeNull()
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: { serializeEntity: () => { throw new Error('secret-must-not-be-displayed') } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const user = userEvent.setup()
    await user.click(canvas.getByRole('button', { name: '引用文档' }))
    await waitFor(() => expect(canvas.getAllByRole('option')).toHaveLength(2))
    await user.keyboard('{Enter}')
    await waitFor(() => expect(canvas.getByRole('alert')).toHaveTextContent('无法插入所选引用'))
    await expect(canvas.getByRole('textbox', { name: '正文' })).toHaveValue('Hello world')
    await expect(canvas.queryByText('secret-must-not-be-displayed')).toBeNull()
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{ args: { readonly: true } }`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{ args: { disabled: true } }`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{ args: { modelValue: '<img src=x onerror="alert(1)"> **纯文本**', entityKinds: [] }, render: args => ({ components: { MarkdownEditor }, setup: () => ({ args }), template: '<MarkdownEditor v-bind="args" />' }) }`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{ decorators: [() => ({ template: '<div style="width:280px;max-width:100%"><story /></div>' })] }`,...k.parameters?.docs?.source}}}})))()}j();export{b as AsyncSafety,_ as Default,D as Disabled,C as Empty,v as EntityInjection,y as ErrorAndRetry,S as ExternalUpdate,w as Lifecycle,k as Narrow,x as Pagination,E as Readonly,O as SafeFallback,T as SerializeFailure,A as __namedExportsOrder,g as default};
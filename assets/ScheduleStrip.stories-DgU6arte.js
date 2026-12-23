import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Q as t,fn as n}from"./iframe-Ch26IyVN.js";import{n as r,t as i}from"./Button-CYwTjD20.js";import{n as a,t as o}from"./ScheduleStrip-BK4OGqpL.js";var s,c,l,u;function d(){return(d=e((()=>{t(),a(),r(),s={title:`Content/ScheduleStrip`,component:o,tags:[`autodocs`]},c=[{key:`wed`,day:`23`,weekday:`周三`,count:`10部`,today:!0},{key:`thu`,day:`24`,weekday:`周四`,count:`7部`},{key:`fri`,day:`25`,weekday:`周五`,count:`6部`},{key:`sat`,day:`26`,weekday:`周六`,count:`16部`},{key:`sun`,day:`27`,weekday:`周日`,count:`19部`},{key:`mon`,day:`28`,weekday:`周一`,count:`4部`},{key:`tue`,day:`29`,weekday:`周二`,count:`3部`}],l={render:()=>({components:{ScheduleStrip:o,Button:i},setup:()=>({active:n(`wed`),days:c,nodes:[{id:`21`,label:`21:00`,active:!0},{id:`2130`,label:`21:30`},{id:`2245`,label:`22:45`},{id:`2330`,label:`23:30`}]}),template:`<ScheduleStrip v-model="active" label="今日更新" :days="days" current-time="14:21" status-text="已发 2 · 待发 4" range-start="今天" range-end="18:00 - 24:00" :nodes="nodes"><template #next-up><div style="display:flex;align-items:center;gap:12px"><div><div style="font-size:11px;color:var(--moe-primary-ink);font-weight:600">下一部 · 21:00</div><div style="font-size:13px;font-weight:600">薄荷色夏日站台</div></div><Button size="sm" variant="bordered">订阅</Button></div></template></ScheduleStrip>`})},u=[`Default`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { ScheduleStrip, Button },
    setup: () => ({
      active: ref('wed'),
      days,
      nodes: [
        { id: '21', label: '21:00', active: true },
        { id: '2130', label: '21:30' },
        { id: '2245', label: '22:45' },
        { id: '2330', label: '23:30' },
      ],
    }),
    template: '<ScheduleStrip v-model="active" label="今日更新" :days="days" current-time="14:21" status-text="已发 2 · 待发 4" range-start="今天" range-end="18:00 - 24:00" :nodes="nodes"><template #next-up><div style="display:flex;align-items:center;gap:12px"><div><div style="font-size:11px;color:var(--moe-primary-ink);font-weight:600">下一部 · 21:00</div><div style="font-size:13px;font-weight:600">薄荷色夏日站台</div></div><Button size="sm" variant="bordered">订阅</Button></div></template></ScheduleStrip>',
  }),
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Default,u as __namedExportsOrder,s as default};
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Q as t,hn as n}from"./iframe-Dtdh7-OG.js";import{dc as r,lc as i,n as a,t as o,uc as s}from"./DatePicker-Bv56ecTF.js";import{c,d as l,f as u,i as d,l as f,n as p,r as m,s as h,t as g,u as _}from"./DateTimePicker-CjsSBMpo.js";var v,y,b,x,S,C;function w(){return(w=e((()=>{t(),r(),a(),d(),p(),u(),_(),c(),v={title:`Controls/DatePicker`,component:o,tags:[`autodocs`]},y={args:{label:`发行日期`},render:()=>({components:{DatePicker:o},setup:()=>({value:n(new i(2026,12,23)),presets:[{label:`今天`,value:new i(2026,12,23)},{label:`一周后`,value:new i(2026,12,30)},{label:`月末`,value:new i(2026,12,31)}]}),template:`<div class="max-w-sm"><DatePicker v-model="value" label="发行日期" clearable :presets="presets" /></div>`})},b={args:{label:`发售周期`},render:()=>({components:{DateRangePicker:m},setup:()=>({range:n({start:new i(2026,12,17),end:new i(2026,12,23)}),presets:[{label:`近 7 天`,value:{start:new i(2026,12,17),end:new i(2026,12,23)}},{label:`近 30 天`,value:{start:new i(2026,11,24),end:new i(2026,12,23)}},{label:`本月`,value:{start:new i(2026,12,1),end:new i(2026,12,31)}}]}),template:`<div class="max-w-md"><DateRangePicker v-model="range" label="发售周期" clearable :number-of-months="2" :presets="presets" /></div>`})},x={args:{label:`更新时间`},render:()=>({components:{DateTimePicker:g},setup:()=>({value:n(new s(2026,12,23,21,0))}),template:`<div class="max-w-sm"><DateTimePicker v-model="value" label="更新时间" clearable /></div>`})},S={args:{label:`月份与年份`},render:()=>({components:{MonthPicker:l,MonthRangePicker:f,YearPicker:h},setup:()=>({month:n(new i(2026,12,1)),monthRange:n({start:new i(2026,10,1),end:new i(2026,12,1)}),year:n(new i(2026,1,1))}),template:`<div class="flex flex-wrap items-start gap-6"><MonthPicker v-model="month" label="选择月份" /><MonthRangePicker v-model="monthRange" label="月份范围" /><YearPicker v-model="year" label="选择年份" /></div>`})},C=[`Single`,`DateRange`,`DateTime`,`MonthAndYear`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: { label: '发行日期' },
  render: () => ({
    components: { DatePicker },
    setup: () => {
      const value = shallowRef(new CalendarDate(2026, 12, 23))
      const presets = [
        { label: '今天', value: new CalendarDate(2026, 12, 23) },
        { label: '一周后', value: new CalendarDate(2026, 12, 30) },
        { label: '月末', value: new CalendarDate(2026, 12, 31) },
      ]
      return { value, presets }
    },
    template: '<div class="max-w-sm"><DatePicker v-model="value" label="发行日期" clearable :presets="presets" /></div>',
  }),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: { label: '发售周期' },
  render: () => ({
    components: { DateRangePicker },
    setup: () => {
      const range = shallowRef<RekaDateRange>({ start: new CalendarDate(2026, 12, 17), end: new CalendarDate(2026, 12, 23) })
      const presets = [
        { label: '近 7 天', value: { start: new CalendarDate(2026, 12, 17), end: new CalendarDate(2026, 12, 23) } },
        { label: '近 30 天', value: { start: new CalendarDate(2026, 11, 24), end: new CalendarDate(2026, 12, 23) } },
        { label: '本月', value: { start: new CalendarDate(2026, 12, 1), end: new CalendarDate(2026, 12, 31) } },
      ]
      return { range, presets }
    },
    template: '<div class="max-w-md"><DateRangePicker v-model="range" label="发售周期" clearable :number-of-months="2" :presets="presets" /></div>',
  }),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: { label: '更新时间' },
  render: () => ({
    components: { DateTimePicker },
    setup: () => {
      const value = shallowRef(new CalendarDateTime(2026, 12, 23, 21, 0))
      return { value }
    },
    template: '<div class="max-w-sm"><DateTimePicker v-model="value" label="更新时间" clearable /></div>',
  }),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: { label: '月份与年份' },
  render: () => ({
    components: { MonthPicker, MonthRangePicker, YearPicker },
    setup: () => {
      const month = shallowRef(new CalendarDate(2026, 12, 1))
      const monthRange = shallowRef<RekaDateRange>({ start: new CalendarDate(2026, 10, 1), end: new CalendarDate(2026, 12, 1) })
      const year = shallowRef(new CalendarDate(2026, 1, 1))
      return { month, monthRange, year }
    },
    template: '<div class="flex flex-wrap items-start gap-6"><MonthPicker v-model="month" label="选择月份" /><MonthRangePicker v-model="monthRange" label="月份范围" /><YearPicker v-model="year" label="选择年份" /></div>',
  }),
}`,...S.parameters?.docs?.source}}}})))()}w();export{b as DateRange,x as DateTime,S as MonthAndYear,y as Single,C as __namedExportsOrder,v as default};
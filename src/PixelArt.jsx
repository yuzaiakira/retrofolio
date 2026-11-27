export default function PixelArt({kind='computer',className=''}) {
  const colors={ink:'#343b32',shadow:'#797b68',case:'#c2b9a2',screen:'#a9b393',accent:'#a45d43',paper:'#ece4ce'};
  const c=colors;
  return <svg className={className} viewBox="0 0 160 112" aria-hidden="true" shapeRendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 100H152V103H8Z" fill="currentColor" opacity=".16"/>
    {kind==='computer' || kind==='terminal' ? <>
      <path d="M37 9H119V13H125V76H31V13H37Z" fill={c.ink}/>
      <path d="M36 14H120V70H36Z" fill={c.case}/>
      <path d="M42 20H114V60H42Z" fill={c.ink}/>
      <path d="M46 24H110V56H46Z" fill={c.screen}/>
      <path d="M55 33H61V37H65V41H61V45H55V41H59V37H55ZM70 44H83V47H70Z" fill={c.ink}/>
      <path d="M41 64H75V67H41Z" fill={c.shadow}/><path d="M111 64H115V68H111Z" fill={c.accent}/>
      <path d="M64 76H94V87H108V91H51V87H64Z" fill={c.shadow}/>
      <path d="M29 94H124V97H132V103H21V97H29Z" fill={c.ink}/><path d="M30 96H123V99H30ZM43 101H108V103H43Z" fill={c.case}/>
      {kind==='terminal' && <path d="M88 30H103V33H88ZM88 36H103V39H88ZM88 42H99V45H88Z" fill={c.accent}/>}
    </> : kind==='arcade' ? <>
      <path d="M24 24H136V31H143V84H136V91H24V84H17V31H24Z" fill={c.ink}/>
      <path d="M28 31H132V83H28Z" fill={c.case}/><path d="M57 35H103V78H57Z" fill={c.ink}/><path d="M62 40H98V73H62Z" fill={c.screen}/>
      <path d="M35 52H51V59H35ZM40 47H46V64H40Z" fill={c.ink}/><path d="M113 47H121V55H113ZM124 60H132V68H124Z" fill={c.accent}/>
      <path d="M75 48H85V52H89V62H85V66H75V62H71V52H75Z" fill={c.ink}/>
    </> : <>
      <path d="M35 14H119V99H35Z" fill={c.ink}/><path d="M40 19H114V94H40Z" fill={c.paper}/>
      <path d="M47 27H103V31H47ZM47 36H87V40H47Z" fill={c.ink}/><path d="M47 46H77V72H47Z" fill={c.screen}/><path d="M83 47H105V50H83ZM83 55H105V58H83ZM83 63H101V66H83ZM47 79H105V82H47ZM47 86H94V89H47Z" fill={c.shadow}/><path d="M103 20H110V35H103Z" fill={c.accent}/>
    </>}
    <path d="M14 19h8v2h-8zM18 15h2v10h-2zM138 13h8v2h-8zM141 10h2v8h-2z" fill={c.accent} opacity=".7"/>
  </svg>;
}

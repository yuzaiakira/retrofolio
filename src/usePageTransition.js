import {useCallback,useEffect,useRef,useState} from 'react';
import {routeFromHash} from './routes.js';

// Both stages animate the actual DOM, rather than browser-generated snapshots.
// Animation events drive the handoff; bounded timers recover from interrupted CSS.
export function usePageTransition(){
  const [view,setView]=useState(()=>({path:routeFromHash(location.hash),phase:'idle'}));
  const current=useRef(view);
  const target=useRef(view.path);
  const timer=useRef(null);
  const reduced=useRef(null);
  const clear=useCallback(()=>{if(timer.current!==null){clearTimeout(timer.current);timer.current=null}},[]);
  const show=useCallback((path,phase)=>{const next={path,phase};current.current=next;setView(next)},[]);
  const settle=useCallback(()=>{clear();show(target.current,'idle')},[clear,show]);
  const enter=useCallback(()=>{
    clear();
    if(reduced.current?.matches||target.current===current.current.path){settle();return}
    show(target.current,'entering');
    timer.current=setTimeout(()=>{if(current.current.phase==='entering')settle()},700);
  },[clear,show,settle]);
  const onAnimationEnd=useCallback(event=>{
    if(event.target!==event.currentTarget)return;
    if(event.animationName==='route-exit'&&current.current.phase==='exiting')enter();
    else if(event.animationName==='route-enter'&&current.current.phase==='entering')settle();
  },[enter,settle]);
  useEffect(()=>{
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    reduced.current=media;
    const update=()=>{
      const next=routeFromHash(location.hash);
      if(next===target.current)return;
      target.current=next;
      if(media.matches||document.hidden){settle();return}
      if(next===current.current.path){settle();return}
      // Keep the first exit in progress; the newest requested destination wins.
      if(current.current.phase==='exiting')return;
      clear();
      show(current.current.path,'exiting');
      timer.current=setTimeout(()=>{if(current.current.phase==='exiting')enter()},360);
    };
    const motionChanged=()=>{if(media.matches)settle()};
    const visibilityChanged=()=>{if(document.hidden&&current.current.phase!=='idle')settle()};
    window.addEventListener('hashchange',update);
    media.addEventListener?.('change',motionChanged);
    document.addEventListener('visibilitychange',visibilityChanged);
    update();
    return()=>{clear();window.removeEventListener('hashchange',update);media.removeEventListener?.('change',motionChanged);document.removeEventListener('visibilitychange',visibilityChanged)};
  },[clear,show,settle,enter]);
  return {...view,onAnimationEnd};
}

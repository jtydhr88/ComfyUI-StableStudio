import{ae as C,bB as c,bC as u,ao as f,at as P,bD as $,bE as k,bF as D,bG as S,bH as E,bI as K,P as O,G as l,B as b,r as p,m as g,bJ as I,c as w,bK as x,e as v,E as T,k as B,S as H,aR as _}from"./index-2104db4c.js";var j=`
    .p-tabview-tablist-container {
        position: relative;
    }

    .p-tabview-scrollable > .p-tabview-tablist-container {
        overflow: hidden;
    }

    .p-tabview-tablist-scroll-container {
        overflow-x: auto;
        overflow-y: hidden;
        scroll-behavior: smooth;
        scrollbar-width: none;
        overscroll-behavior: contain auto;
    }

    .p-tabview-tablist-scroll-container::-webkit-scrollbar {
        display: none;
    }

    .p-tabview-tablist {
        display: flex;
        margin: 0;
        padding: 0;
        list-style-type: none;
        flex: 1 1 auto;
        background: dt('tabview.tab.list.background');
        border: 1px solid dt('tabview.tab.list.border.color');
        border-width: 0 0 1px 0;
        position: relative;
    }

    .p-tabview-tab-header {
        cursor: pointer;
        user-select: none;
        display: flex;
        align-items: center;
        text-decoration: none;
        position: relative;
        overflow: hidden;
        border-style: solid;
        border-width: 0 0 1px 0;
        border-color: transparent transparent dt('tabview.tab.border.color') transparent;
        color: dt('tabview.tab.color');
        padding: 1rem 1.125rem;
        font-weight: 600;
        border-top-right-radius: dt('border.radius.md');
        border-top-left-radius: dt('border.radius.md');
        transition:
            color dt('tabview.transition.duration'),
            outline-color dt('tabview.transition.duration');
        margin: 0 0 -1px 0;
        outline-color: transparent;
    }

    .p-tabview-tablist-item:not(.p-disabled) .p-tabview-tab-header:focus-visible {
        outline: dt('focus.ring.width') dt('focus.ring.style') dt('focus.ring.color');
        outline-offset: -1px;
    }

    .p-tabview-tablist-item:not(.p-highlight):not(.p-disabled):hover > .p-tabview-tab-header {
        color: dt('tabview.tab.hover.color');
    }

    .p-tabview-tablist-item.p-highlight > .p-tabview-tab-header {
        color: dt('tabview.tab.active.color');
    }

    .p-tabview-tab-title {
        line-height: 1;
        white-space: nowrap;
    }

    .p-tabview-next-button,
    .p-tabview-prev-button {
        position: absolute;
        top: 0;
        margin: 0;
        padding: 0;
        z-index: 2;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: dt('tabview.nav.button.background');
        color: dt('tabview.nav.button.color');
        width: 2.5rem;
        border-radius: 0;
        outline-color: transparent;
        transition:
            color dt('tabview.transition.duration'),
            outline-color dt('tabview.transition.duration');
        box-shadow: dt('tabview.nav.button.shadow');
        border: none;
        cursor: pointer;
        user-select: none;
    }

    .p-tabview-next-button:focus-visible,
    .p-tabview-prev-button:focus-visible {
        outline: dt('focus.ring.width') dt('focus.ring.style') dt('focus.ring.color');
        outline-offset: dt('focus.ring.offset');
    }

    .p-tabview-next-button:hover,
    .p-tabview-prev-button:hover {
        color: dt('tabview.nav.button.hover.color');
    }

    .p-tabview-prev-button {
        left: 0;
    }

    .p-tabview-next-button {
        right: 0;
    }

    .p-tabview-panels {
        background: dt('tabview.tab.panel.background');
        color: dt('tabview.tab.panel.color');
        padding: 0.875rem 1.125rem 1.125rem 1.125rem;
    }

    .p-tabview-ink-bar {
        z-index: 1;
        display: block;
        position: absolute;
        bottom: -1px;
        height: 1px;
        background: dt('tabview.tab.active.border.color');
        transition: 250ms cubic-bezier(0.35, 0, 0.25, 1);
    }
`,L={root:function(t){var e=t.props;return["p-tabview p-component",{"p-tabview-scrollable":e.scrollable}]},navContainer:"p-tabview-tablist-container",prevButton:"p-tabview-prev-button",navContent:"p-tabview-tablist-scroll-container",nav:"p-tabview-tablist",tab:{header:function(t){var e=t.instance,n=t.tab,i=t.index;return["p-tabview-tablist-item",e.getTabProp(n,"headerClass"),{"p-tabview-tablist-item-active":e.d_activeIndex===i,"p-disabled":e.getTabProp(n,"disabled")}]},headerAction:"p-tabview-tab-header",headerTitle:"p-tabview-tab-title",content:function(t){var e=t.instance,n=t.tab;return["p-tabview-panel",e.getTabProp(n,"contentClass")]}},inkbar:"p-tabview-ink-bar",nextButton:"p-tabview-next-button",panelContainer:"p-tabview-panels"},N=C.extend({name:"tabview",style:j,classes:L}),V={name:"BaseTabView",extends:K,props:{activeIndex:{type:Number,default:0},lazy:{type:Boolean,default:!1},scrollable:{type:Boolean,default:!1},tabindex:{type:Number,default:0},selectOnFocus:{type:Boolean,default:!1},prevButtonProps:{type:null,default:null},nextButtonProps:{type:null,default:null},prevIcon:{type:String,default:void 0},nextIcon:{type:String,default:void 0}},style:N,provide:function(){return{$pcTabs:void 0,$pcTabView:this,$parentInstance:this}}},F={name:"TabView",extends:V,inheritAttrs:!1,emits:["update:activeIndex","tab-change","tab-click"],data:function(){return{d_activeIndex:this.activeIndex,isPrevButtonDisabled:!0,isNextButtonDisabled:!1}},watch:{activeIndex:function(t){this.d_activeIndex=t,this.scrollInView({index:t})}},mounted:function(){console.warn("Deprecated since v4. Use Tabs component instead."),this.updateInkBar(),this.scrollable&&this.updateButtonState()},updated:function(){this.updateInkBar(),this.scrollable&&this.updateButtonState()},methods:{isTabPanel:function(t){return t.type.name==="TabPanel"},isTabActive:function(t){return this.d_activeIndex===t},getTabProp:function(t,e){return t.props?t.props[e]:void 0},getKey:function(t,e){return this.getTabProp(t,"header")||e},getTabHeaderActionId:function(t){return"".concat(this.$id,"_").concat(t,"_header_action")},getTabContentId:function(t){return"".concat(this.$id,"_").concat(t,"_content")},getTabPT:function(t,e,n){var i=this.tabs.length,s={props:t.props,parent:{instance:this,props:this.$props,state:this.$data},context:{index:n,count:i,first:n===0,last:n===i-1,active:this.isTabActive(n)}};return c(this.ptm("tabpanel.".concat(e),{tabpanel:s}),this.ptm("tabpanel.".concat(e),s),this.ptmo(this.getTabProp(t,"pt"),e,s))},onScroll:function(t){this.scrollable&&this.updateButtonState(),t.preventDefault()},onPrevButtonClick:function(){var t=this.$refs.content,e=u(t),n=t.scrollLeft-e;t.scrollLeft=n<=0?0:n},onNextButtonClick:function(){var t=this.$refs.content,e=u(t)-this.getVisibleButtonWidths(),n=t.scrollLeft+e,i=t.scrollWidth-e;t.scrollLeft=n>=i?i:n},onTabClick:function(t,e,n){this.changeActiveIndex(t,e,n),this.$emit("tab-click",{originalEvent:t,index:n})},onTabKeyDown:function(t,e,n){switch(t.code){case"ArrowLeft":this.onTabArrowLeftKey(t);break;case"ArrowRight":this.onTabArrowRightKey(t);break;case"Home":this.onTabHomeKey(t);break;case"End":this.onTabEndKey(t);break;case"PageDown":this.onPageDownKey(t);break;case"PageUp":this.onPageUpKey(t);break;case"Enter":case"NumpadEnter":case"Space":this.onTabEnterKey(t,e,n);break}},onTabArrowRightKey:function(t){var e=this.findNextHeaderAction(t.target.parentElement);e?this.changeFocusedTab(t,e):this.onTabHomeKey(t),t.preventDefault()},onTabArrowLeftKey:function(t){var e=this.findPrevHeaderAction(t.target.parentElement);e?this.changeFocusedTab(t,e):this.onTabEndKey(t),t.preventDefault()},onTabHomeKey:function(t){var e=this.findFirstHeaderAction();this.changeFocusedTab(t,e),t.preventDefault()},onTabEndKey:function(t){var e=this.findLastHeaderAction();this.changeFocusedTab(t,e),t.preventDefault()},onPageDownKey:function(t){this.scrollInView({index:this.$refs.nav.children.length-2}),t.preventDefault()},onPageUpKey:function(t){this.scrollInView({index:0}),t.preventDefault()},onTabEnterKey:function(t,e,n){this.changeActiveIndex(t,e,n),t.preventDefault()},findNextHeaderAction:function(t){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,n=e?t:t.nextElementSibling;return n?f(n,"data-p-disabled")||f(n,"data-pc-section")==="inkbar"?this.findNextHeaderAction(n):P(n,'[data-pc-section="headeraction"]'):null},findPrevHeaderAction:function(t){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,n=e?t:t.previousElementSibling;return n?f(n,"data-p-disabled")||f(n,"data-pc-section")==="inkbar"?this.findPrevHeaderAction(n):P(n,'[data-pc-section="headeraction"]'):null},findFirstHeaderAction:function(){return this.findNextHeaderAction(this.$refs.nav.firstElementChild,!0)},findLastHeaderAction:function(){return this.findPrevHeaderAction(this.$refs.nav.lastElementChild,!0)},changeActiveIndex:function(t,e,n){!this.getTabProp(e,"disabled")&&this.d_activeIndex!==n&&(this.d_activeIndex=n,this.$emit("update:activeIndex",n),this.$emit("tab-change",{originalEvent:t,index:n}),this.scrollInView({index:n}))},changeFocusedTab:function(t,e){if(e&&($(e),this.scrollInView({element:e}),this.selectOnFocus)){var n=parseInt(e.parentElement.dataset.pcIndex,10),i=this.tabs[n];this.changeActiveIndex(t,i,n)}},scrollInView:function(t){var e=t.element,n=t.index,i=n===void 0?-1:n,s=e||this.$refs.nav.children[i];s&&s.scrollIntoView&&s.scrollIntoView({block:"nearest"})},updateInkBar:function(){var t=this.$refs.nav.children[this.d_activeIndex];this.$refs.inkbar.style.width=u(t)+"px",this.$refs.inkbar.style.left=k(t).left-k(this.$refs.nav).left+"px"},updateButtonState:function(){var t=this.$refs.content,e=t.scrollLeft,n=t.scrollWidth,i=u(t);this.isPrevButtonDisabled=e===0,this.isNextButtonDisabled=parseInt(e)===n-i},getVisibleButtonWidths:function(){var t=this.$refs,e=t.prevBtn,n=t.nextBtn;return[e,n].reduce(function(i,s){return s?i+u(s):i},0)}},computed:{tabs:function(){var t=this;return this.$slots.default().reduce(function(e,n){return t.isTabPanel(n)?e.push(n):n.children&&n.children instanceof Array&&n.children.forEach(function(i){t.isTabPanel(i)&&e.push(i)}),e},[])},prevButtonAriaLabel:function(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.previous:void 0},nextButtonAriaLabel:function(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.next:void 0}},directives:{ripple:D},components:{ChevronLeftIcon:S,ChevronRightIcon:E}};function h(t){return h=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},h(t)}function A(t,e){var n=Object.keys(t);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(t);e&&(i=i.filter(function(s){return Object.getOwnPropertyDescriptor(t,s).enumerable})),n.push.apply(n,i)}return n}function d(t){for(var e=1;e<arguments.length;e++){var n=arguments[e]!=null?arguments[e]:{};e%2?A(Object(n),!0).forEach(function(i){R(t,i,n[i])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(n)):A(Object(n)).forEach(function(i){Object.defineProperty(t,i,Object.getOwnPropertyDescriptor(n,i))})}return t}function R(t,e,n){return(e=z(e))in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function z(t){var e=W(t,"string");return h(e)=="symbol"?e:e+""}function W(t,e){if(h(t)!="object"||!t)return t;var n=t[Symbol.toPrimitive];if(n!==void 0){var i=n.call(t,e);if(h(i)!="object")return i;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(t)}var G=["tabindex","aria-label"],U=["data-p-active","data-p-disabled","data-pc-index"],J=["id","tabindex","aria-disabled","aria-selected","aria-controls","onClick","onKeydown"],q=["tabindex","aria-label"],M=["id","aria-labelledby","data-pc-index","data-p-active"];function Q(t,e,n,i,s,a){var m=O("ripple");return l(),b("div",c({class:t.cx("root"),role:"tablist"},t.ptmi("root")),[p("div",c({class:t.cx("navContainer")},t.ptm("navContainer")),[t.scrollable&&!s.isPrevButtonDisabled?g((l(),b("button",c({key:0,ref:"prevBtn",type:"button",class:t.cx("prevButton"),tabindex:t.tabindex,"aria-label":a.prevButtonAriaLabel,onClick:e[0]||(e[0]=function(){return a.onPrevButtonClick&&a.onPrevButtonClick.apply(a,arguments)})},d(d({},t.prevButtonProps),t.ptm("prevButton")),{"data-pc-group-section":"navbutton"}),[I(t.$slots,"previcon",{},function(){return[(l(),w(x(t.prevIcon?"span":"ChevronLeftIcon"),c({"aria-hidden":"true",class:t.prevIcon},t.ptm("prevIcon")),null,16,["class"]))]})],16,G)),[[m]]):v("",!0),p("div",c({ref:"content",class:t.cx("navContent"),onScroll:e[1]||(e[1]=function(){return a.onScroll&&a.onScroll.apply(a,arguments)})},t.ptm("navContent")),[p("ul",c({ref:"nav",class:t.cx("nav")},t.ptm("nav")),[(l(!0),b(T,null,B(a.tabs,function(o,r){return l(),b("li",c({key:a.getKey(o,r),style:a.getTabProp(o,"headerStyle"),class:t.cx("tab.header",{tab:o,index:r}),role:"presentation"},{ref_for:!0},d(d(d({},a.getTabProp(o,"headerProps")),a.getTabPT(o,"root",r)),a.getTabPT(o,"header",r)),{"data-pc-name":"tabpanel","data-p-active":s.d_activeIndex===r,"data-p-disabled":a.getTabProp(o,"disabled"),"data-pc-index":r}),[g((l(),b("a",c({id:a.getTabHeaderActionId(r),class:t.cx("tab.headerAction"),tabindex:a.getTabProp(o,"disabled")||!a.isTabActive(r)?-1:t.tabindex,role:"tab","aria-disabled":a.getTabProp(o,"disabled"),"aria-selected":a.isTabActive(r),"aria-controls":a.getTabContentId(r),onClick:function(y){return a.onTabClick(y,o,r)},onKeydown:function(y){return a.onTabKeyDown(y,o,r)}},{ref_for:!0},d(d({},a.getTabProp(o,"headerActionProps")),a.getTabPT(o,"headerAction",r))),[o.props&&o.props.header?(l(),b("span",c({key:0,class:t.cx("tab.headerTitle")},{ref_for:!0},a.getTabPT(o,"headerTitle",r)),H(o.props.header),17)):v("",!0),o.children&&o.children.header?(l(),w(x(o.children.header),{key:1})):v("",!0)],16,J)),[[m]])],16,U)}),128)),p("li",c({ref:"inkbar",class:t.cx("inkbar"),role:"presentation","aria-hidden":"true"},t.ptm("inkbar")),null,16)],16)],16),t.scrollable&&!s.isNextButtonDisabled?g((l(),b("button",c({key:1,ref:"nextBtn",type:"button",class:t.cx("nextButton"),tabindex:t.tabindex,"aria-label":a.nextButtonAriaLabel,onClick:e[2]||(e[2]=function(){return a.onNextButtonClick&&a.onNextButtonClick.apply(a,arguments)})},d(d({},t.nextButtonProps),t.ptm("nextButton")),{"data-pc-group-section":"navbutton"}),[I(t.$slots,"nexticon",{},function(){return[(l(),w(x(t.nextIcon?"span":"ChevronRightIcon"),c({"aria-hidden":"true",class:t.nextIcon},t.ptm("nextIcon")),null,16,["class"]))]})],16,q)),[[m]]):v("",!0)],16),p("div",c({class:t.cx("panelContainer")},t.ptm("panelContainer")),[(l(!0),b(T,null,B(a.tabs,function(o,r){return l(),b(T,{key:a.getKey(o,r)},[!t.lazy||a.isTabActive(r)?g((l(),b("div",c({key:0,id:a.getTabContentId(r),style:a.getTabProp(o,"contentStyle"),class:t.cx("tab.content",{tab:o}),role:"tabpanel","aria-labelledby":a.getTabHeaderActionId(r)},{ref_for:!0},d(d(d({},a.getTabProp(o,"contentProps")),a.getTabPT(o,"root",r)),a.getTabPT(o,"content",r)),{"data-pc-name":"tabpanel","data-pc-index":r,"data-p-active":s.d_activeIndex===r}),[(l(),w(x(o)))],16,M)),[[_,t.lazy?!0:a.isTabActive(r)]]):v("",!0)],64)}),128))],16)],16)}F.render=Q;export{F as z};

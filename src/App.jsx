//JSX =Javascrtipt +HTML
//App()表示是一個 React組件(字首大寫)
//組件有兩種寫法
//1. 傳統 function
//2.()=> 函數式
//return()<----裡面只能放單一標籤
//若要放多組標籤 則必須要用<>....</>或<div>......</div>來圍住
function App() {
  return (
    <>
    <h1> Hello React</h1>
    <h1> Hello React</h1> 
    <h1> Hello React</h1>
    
    </>
  )
}

export const PPA= () =>{
  return(
    <>
      <h1>Hello PPA!!</h1>
      <h1>我是函數式!! </h1>
    </>
  )
}

  export function APA(){
  return(
    <>
      <h1>Hello APA!!</h1>
      <h1>我是傳統function</h1>
    </>
  )
}

export default App//預設匯出 (一個JSX黨最多只有一個)

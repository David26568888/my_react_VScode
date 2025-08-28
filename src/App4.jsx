//陣列
function App(){
    const fruits = ['西瓜','芒果','榴槤','荔枝','龍眼','火龍果','椰子']

    const fruits2 = [
        <li>西瓜</li>,
        <li>芒果</li>,
        <li>榴槤</li>,
        <li>荔枝</li>,
        <li>龍眼</li>,
        <li>火龍果</li>,
        <li>椰子</li>
    ];

    const fruits3 = fruits.map((fruit,index)=>(<li key={index}> {index}:{fruit}</li>))

    return (
    <>
        {fruits}
        {fruits2}
        {fruits3}
    </>

    )
}

export default App;
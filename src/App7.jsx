/*
透過子組件分出 TableHeader , TableBody與TableFooter 來組成整個Table
讓元件結構更清晰易於維護
*/
//表頭
function TableHeader() {
    return (
        <thead>
            <tr>
                <th>id</th><th>category</th><th>name</th><th>price</th><th>qty</th><th>subtotal</th>
            </tr>
        </thead>
    )
}
//表格主體(身體)
function TableBody({ products }) {
    return (
        <tbody>
            {
                products.map((product, index) => (
                    <tr key={product.id}>
                        <td>{product.id}</td>
                        <td>{product.category}</td>
                        <td>{product.name}</td>
                        <td>{product.price}</td>
                        <td>{product.qty}</td>
                        <td>{product.price * product.qty}</td>
                    </tr>
                ))
            }
        </tbody>
    )
}
//表格底部
function TableFooter({ total }) {
    return (
        <tfoot>
            <tr style={{ backgroundColor: '#7e7a7aff' }}>
                <td colSpan="5" align="right">總價:</td><td>{total.toLocaleString()}</td>
            </tr>
        </tfoot>
    )
}

function App() {
    const products = [
        { id: 1, name: '蘋果', price: 40, category: '水果', qty: 2 },
        { id: 2, name: '洗髮精', price: 120, category: '日用品', qty: 4 },
        { id: 3, name: '香蕉', price: 55, category: '水果', qty: 6 },
        { id: 4, name: '牙膏', price: 45, category: '日用品', qty: 8 }
    ];

    const total = products.reduce((sum, product) => sum + product.price * product.qty, 0);

    return (
        <>
            <h1>商品資訊</h1>
            <table class="pure-table pure-table-bordered">
                <TableHeader />
                <TableBody products={products} />
                <TableFooter total={total} />
            </table>
        </>
    )

}

export default App;
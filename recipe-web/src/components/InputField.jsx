export default function InputField()
{
    return(
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%'}}>
            <input type="text" placeholder="Search recipes..." style={{ width: '80%' }}/>
            <button style={{ width: '20%' }}>Search</button>
        </div>
    )
}
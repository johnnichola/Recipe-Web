export default function InputField()
{
    return(
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', height: '40px'}}>
            <input type="text" placeholder="Search recipes..." style={{ width: '80%', height: '100%', borderRadius: '10px' }}/>
            <button style={{ width: '20%', height: '100%' }}>Search</button>
        </div>
    )
}
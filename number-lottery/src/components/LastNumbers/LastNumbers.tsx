import './LastNumbers.css'

export default function LastNumbers({lastNumbers}: {lastNumbers: number[]}) {

    return <div className='lastDrawns'>
        <span>Últimos sorteios: </span>
        <div>{lastNumbers.map((number, index) => <span key={index}><span className='numbers'>{number}</span> | </span> )}</div>
    </div>
}
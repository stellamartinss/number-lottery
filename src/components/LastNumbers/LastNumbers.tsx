import './LastNumbers.css'

type LastNumbersProps = {
    lastNumbers: number[];
}

export default function LastNumbers({lastNumbers}: LastNumbersProps) {

    return <div className='lastDrawns'>
        <span>Últimos sorteios: </span>
        <div>{lastNumbers.map((number, index) => <span key={index}><span className='numbers'>{number}</span> | </span> )}</div>
    </div>
}
import './HpXp.css'

export default function HpXp({hp, xp}) {
    return (
        <div className='flex flex-col m-4'>
            <div>
                <div className="progress-bar">
                    <div className="light-reflection"></div>
                    <div className={'progress bg-red-500'} style={{
                        width: hp + '%',
                    }}></div>
                </div>
                <div className="progress-text">{hp}%</div>
            </div>
            <div>
                <div className="progress-bar">
                    <div className="light-reflection"></div>
                    <div className={"progress bg-blue-500"} style={{
                        width: xp + '%',
                    }}></div>
                </div>
                <div className="progress-text">{xp} %</div>
            </div>
        </div>
    )
}




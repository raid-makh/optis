import React from 'react';

const CircleProgressBar = ({ percentage, circleWidth }) => {
    const radius = 85;
    const dasharray = radius * Math.PI * 2
    const dashOffSet = dasharray - (dasharray * percentage) / 100

    return (
        <div className=''>
            <svg
                width={circleWidth}
                height={circleWidth}
                viewBox={`0 0 ${circleWidth} ${circleWidth}`}
            >
                <circle
                    cx={circleWidth / 2}
                    cy={circleWidth / 2}
                    strokeWidth="18px"
                    r={radius}
                    className="circle-background"
                    style={{
                        fill: 'none',
                        stroke: '#fff'
                    }}
                />
                <circle
                    cx={circleWidth / 2}
                    cy={circleWidth / 2}
                    strokeWidth="15px"
                    r={radius}
                    className="circle-fill"
                    style={
                        {
                            strokeDasharray: dasharray,
                            strokeDashoffset: dashOffSet,
                            strokeLinecap: 'round',
                            strokeLinejoin: 'round',
                            stroke: 'rgb(25, 245, 5)',
                            fill: 'none'
                        }
                    }
                    transform={`rotate(-90 ${circleWidth / 2} ${circleWidth / 2})`}
                />
                <text 
                    x='50%'
                    y='50%'
                    dy='0.3em'
                    textAnchor='middle'
                    style={
                        {
                            fontFamily: 'Poppins',
                            fontWeight: 'semibold',
                            fontSize: '2rem'

                        }
                    }
                    className='text-border-md-white'
                >
                    Lvl. {percentage}
                </text>
            </svg>
        </div>
    );
};

export default CircleProgressBar;

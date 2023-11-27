
export default function LevelPanel({ maxValue, value }) {
    const percentage = (value / maxValue) * 100;
    const progressColor = 'rgb(25, 245, 5)'

    return (
<div 
        style={{
          width: `200px`,
          height: `200px`,
          display: `flex`,
          alignItems: `center`,
          justifyContent: `center`,
          background: `conic-gradient(${progressColor} ${percentage}%, 0, #ecf0f1 ${(
            100 - parseInt(percentage)
          ).toString()}%)`,
          borderRadius: `50%`
        }}
      >
        <div
          style={{
            display: `flex`,
            alignItems: `center`,
            justifyContent: `center`,
            backgroundColor: `#fff`,
            height: `80%`,
            width: `80%`,
            borderRadius: `50%`,
            boxShadow: `0px 0px 7px 0px rgba(0, 0, 0, 0.1)`
          }}
        >
          <span
            style={{
              fontFamily: `"Poppins", sans-serif`,
              fontSize: `2em`,
              fontWeight: `regular`,
              pointer: 'nones'
            }}
          >
            {'Lvl.' + value}
          </span>
        </div>
      </div>

    );
}

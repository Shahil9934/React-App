

const Counter = ({getName,name}) => {
    const oldName = "Shahil"
    return(
        <div>
            <h3>{`Counter Component ${name}`}</h3>
             <button onClick={() => getName(oldName)}>getName</button>
        </div>
    )
}

export default Counter;
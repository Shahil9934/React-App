const Test = ({parentsharedData}) => {

    const dataHandler = () => {
        parentsharedData("Welcome India")
    }
    return(
        <div>
            <h3>Test Component</h3>
            <button onClick={dataHandler}>CLICK_Child</button>
        </div>
    )
}

export default Test;
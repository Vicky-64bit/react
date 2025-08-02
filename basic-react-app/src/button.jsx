function handleclick(event){
    console.log("Hello!");
    console.log(event);
}

function handleMouseOver(){
    console.log("BYE!");
}
function handleDblClick(){
    console.log("You double clicked!");
}

export default function Button(){
    return (
        <div>
            <button onClick={handleclick}>Click Me!</button>
            <p onMouseOver={handleMouseOver}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus iure vel et animi iste fuga, facilis tenetur sequi dolores similique perspiciatis neque pariatur atque commodi blanditiis quod repudiandae! Rerum, nulla.</p>
            <button onDoubleClick={handleDblClick}>Double Click ME!</button>
        </div>
    )
}
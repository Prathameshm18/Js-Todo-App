
let take = prompt("what would you like to do");
const todos = [];

while (take !== 'quit' && take !== 'q'){
    if(take === 'list'){
        console.log('************************************');
        for(let i=0;i<todos.length;i++){
            console.log(`${i}:${todos[i]}`);
        }
            console.log('************************************')
    }else if(take === 'new'){
        const newTodo =  prompt("okk...enter the new todo");
        todos.push(newTodo);
        console.log(`${newTodo} addedd success `)
    }else if(take === 'delete'){
        const index = parseInt(prompt("Enter index to delete"));
        if(!Number.isNaN(index)){
            const deleted = todos.splice(index,1);
            console.log(`deleted successs of ${deleted[0]}`)
        }
    }
     take = prompt("what would you like to do")
    



}

console.log("You have been quit out");
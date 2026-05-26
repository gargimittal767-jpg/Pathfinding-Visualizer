let grid = document.getElementById("grid"); 
grid.style.display = "grid";
grid.style.gridTemplateColumns = "repeat(20, 40px)";
let mode = "start";
let grid_data = [];
let visited =[];
let parent =[];
let startCell = null;
let startPos = null;
let endCell = null;
let endPos = null;
let size =20;
let activeInterval = null;  
let q=[]; //queue for bfs and stack for dfs

//loop and grid making
for(let i=0; i<size; i++)
{
    grid_data[i]= [];
    for(let j=0; j<size; j++)
    {
    let cell = document.createElement("div");
    cell.style.width = "40px"; 
    cell.style.height = "40px";
    cell.style.border = "1px solid black"; 
    cell.style.boxSizing = "border-box"; 
    cell.style.backgroundColor = "white";
    grid_data[i][j]= cell;
    

//green,red,and wall
    cell.addEventListener("click", function() {
    
    if(mode == "start")
        {cell.style.backgroundColor = "green";
        startCell = cell;
        startPos ={row:i, col:j};
        mode = "end";
        }
    else if(mode == "end"&& cell.style.backgroundColor != "green" )
        {cell.style.backgroundColor = "red";
            endCell = cell;
            endPos={row:i, col:j};
            mode ="wall";
        }
    else if(cell.style.backgroundColor != "green"&& cell.style.backgroundColor != "red" )
        {
            if(cell.style.backgroundColor == "white")
            {
                cell.style.backgroundColor = "black";
            }
            else
                cell.style.backgroundColor ="white";
        }
    });
    grid.appendChild(cell);
    
    }
}




//start btn chnage name
document.getElementById("algoSelect").addEventListener("change", function()
{
    document.getElementById("start").textContent = "Start " + this.value.toUpperCase();

});


//algo button
document.getElementById("start").addEventListener("click", function(){
if(startCell == null || endCell == null)
{
    alert("please enter Start and End first!!");
    return;
}
let algo = document.getElementById("algoSelect").value;
if(algo=="bfs") runBFS();
else if(algo == "dfs") runDFS();
else alert("Please select an algorithm!");
});



function logic()
{
q=[];
q.push(startPos);

for(let i=0; i<size; i++)
{
    visited[i] = [];
    for(let j=0; j<size; j++)
    {
        visited[i][j]=false;
    }
}

visited[startPos.row][startPos.col] = true;

for(let i=0;i<size;i++)
{
    parent[i]=[];
    for(let j=0;j<size;j++)
    {
        parent[i][j]=null;
        
    }
}
}



//---BFS--- 
function runBFS()
{


   logic();


activeInterval = setInterval(function()
{
    if(q.length ==0)
    {
        clearInterval(activeInterval);
        alert("No path found!"); 
        return;
    }
    
    let current =q.shift();
                //up            //down        //left         //right
    let dric = [{row:-1,col:0},{row:1,col:0},{row:0,col:-1},{row:0,col:1}];
    for(let d=0;d<4;d++)
    {
        let newrow = current.row + dric[d].row;
        let newcol = current.col + dric[d].col;
        if(newrow<0||newrow>=size||newcol<0||newcol>=size)
        {
            continue;
        }
        else if(visited[newrow][newcol] ==true)
        {
            continue;
        }
        else if(grid_data[newrow][newcol].style.backgroundColor=="black")
        {
            continue;
        }
        else if(newrow == endPos.row && newcol == endPos.col)
        {
            clearInterval(activeInterval);
            parent[newrow][newcol] = {row: current.row, col: current.col};
            current = endPos;
            
            activeInterval = setInterval(function() //2nd interval for animation
        {
            if(current ==null)
            {
                clearInterval(activeInterval);
                return;
            }
            if(current.row != startPos.row || current.col != startPos.col)
{
            if(current.row != endPos.row || current.col != endPos.col)
            {
                grid_data[current.row][current.col].style.backgroundColor = "yellow";
            }
}
            current =parent[current.row][current.col];
        },60);
             
            
            return;
        }
        else
        {
            grid_data[newrow][newcol].style.backgroundColor="pink";
            visited[newrow][newcol] = true;
            parent[newrow][newcol] = {row: current.row, col: current.col};
            q.push({row: newrow,col: newcol});
            
        }
    }

},50);

}





//---DFS---
function runDFS()
{
logic();

activeInterval=  setInterval(function()
{
    if(q.length ==0)
    {
        clearInterval(activeInterval);
        alert("No path found!"); 
        return;
    }
    
    let current =q.pop();
    let dric = [{row:-1,col:0},{row:1,col:0},{row:0,col:-1},{row:0,col:1}];
    for(let d=0;d<4;d++)
    {
        let newrow = current.row + dric[d].row;
        let newcol = current.col + dric[d].col;
        if(newrow<0||newrow>=size||newcol<0||newcol>=size)
        {
            continue;
        }
        else if(visited[newrow][newcol] ==true)
        {
            continue;
        }
        else if(grid_data[newrow][newcol].style.backgroundColor=="black")
        {
            continue;
        }
        else if(newrow == endPos.row && newcol == endPos.col)
        {
            clearInterval(activeInterval);
            parent[newrow][newcol] = {row: current.row, col: current.col};
            current = endPos;
            
            activeInterval = setInterval(function() //2nd interval for animation
        {
            if(current ==null)
            {
                clearInterval(activeInterval);
                return;
            }
            if(current.row != startPos.row || current.col != startPos.col)
{
            if(current.row != endPos.row || current.col != endPos.col)
            {
                grid_data[current.row][current.col].style.backgroundColor = "yellow";
            }
}
            current =parent[current.row][current.col];
        },60);
             
            
            return;
        }
        else
        {
            grid_data[newrow][newcol].style.backgroundColor="pink";
            visited[newrow][newcol] = true;
            parent[newrow][newcol] = {row: current.row, col: current.col};
            q.push({row: newrow,col: newcol});
            
        }
    }

},50);

}

//clear Btn
document.getElementById("clearBtn").addEventListener("click",function()
{
    mode ="start";
    startCell = null;
    startPos = null;
    endCell = null;
    endPos = null;
   
    for(let i=0; i<size; i++)
    {
        for(let j=0; j<size; j++)
        {
            grid_data[i][j].style.backgroundColor="white";

        }
    }
    clearInterval(activeInterval);
activeInterval = null;
  
}


);

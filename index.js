const ToDo=()=>{
      const addTask= document.getElementById("inputText");
      const inputValue= addTask.value.trim();

      if(inputValue===""){
        return alert("add a task");
      }
      const li= document.createElement("li");
      li.textContent= inputValue;

      let taskList= document.getElementById("taskList");
      taskList.appendChild(li);


      const delButton= document.createElement("button");
      delButton.classList.add("delButton");
      delButton.textContent="X";
      li.appendChild(delButton);

      li.onclick=function(){
        li.classList.toggle("complete");
      }

      delButton.onclick=function(){
        li.remove();
      }
      addTask.value="";



}




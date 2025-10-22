let input = document.querySelector('.input')
let submit = document.querySelector('.add')
let tasksBox = document.querySelector('.tasks')
let delAll = document.getElementById('delAll')
let DataNotes = []

// DARK THEME
let themeToggle = document.getElementById('themeToggle')

if (JSON.parse(localStorage.getItem('theme')) === 'dark') {
    document.body.classList.add('dark-theme')
    themeToggle.innerHTML = '☀️'
} else {
    document.body.classList.remove('dark-theme')
    themeToggle.innerHTML = '🌙'
}

function darkTheme() {
    if (document.body.classList.contains('dark-theme')) {
        document.body.classList.remove('dark-theme')
        themeToggle.innerHTML = '🌙'
        localStorage.setItem('theme',JSON.stringify('white'))
    }
    else {
        document.body.classList.add('dark-theme')
        localStorage.setItem('theme',JSON.stringify('dark'))
        themeToggle.innerHTML = '☀️'
    }
}

if (localStorage.getItem("Note")) {
    DataNotes = JSON.parse(localStorage.getItem("Note"))
    showNotes()
}

submit.onclick = function(){
    if (input.value.length > 0) {
        createNote(input.value)
        input.value = ''
        setItemInLS()
    }
}


function setItemInLS() {
    localStorage.setItem('Note' ,JSON.stringify(DataNotes))
}

function createNote(titleOfTask){
    let note = {
        id: Date.now(),
        title: titleOfTask,
        completed: false
    }
    DataNotes.push(note)
    showNotes()
}

function showNotes() {
    tasksBox.innerHTML=''

    DataNotes.forEach(function(ele){
        let newNote = document.createElement('div')
        newNote.appendChild(document.createTextNode(ele.title))
        newNote.classList.add('task')
        newNote.setAttribute('data-id', ele.id)
        //check if task is completed or not
        if (ele.completed === true) {
            newNote.classList.add('done')
        }
        // delete button
        let del = document.createElement('button')
        del.classList.add('delete')
        del.appendChild(document.createTextNode('Delete'))
        newNote.appendChild(del)
        // put the newNote in the data
        tasksBox.appendChild(newNote)
        // delete item from local Storage
        delItem()
    })
}

function delItem() {
    tasksBox.addEventListener('click' ,function(e){
        if (e.target.classList.contains('delete')) {
        e.target.parentElement.remove()
        deleteTaskWith(e.target.parentElement.getAttribute('data-id'))
        }
    })
}


function deleteTaskWith(noteid) {
    DataNotes = DataNotes.filter((element) => element.id  != noteid)
    setItemInLS(DataNotes)
}


tasksBox.addEventListener('click',function(e){
   DataNotes.forEach(function(ele){
    if (e.target.getAttribute('data-id') == ele.id) {
        if (ele.completed == false) {
            ele.completed = true
        }
        else{ 
            ele.completed  = false
        }
        e.target.classList.toggle('done')
    }

})
    setItemInLS()
})

//Delete all btn
delAll.onclick = function() {
    DataNotes = []
    showNotes()
    setItemInLS()

}

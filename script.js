function openFeatures() {
    const allElement = document.querySelectorAll('.elem');
    const allElemFullPage = document.querySelectorAll('.fullElem');
    const FullElemPageBackBtn = document.querySelectorAll('.fullElem .back')

    allElement.forEach(function (elem) {
        elem.addEventListener('click', () => {
            allElemFullPage[elem.id].style.display = 'block';
            document.querySelector('.allElement').style.height = '100%';
            document.querySelector('.allElement').style.overflow = 'hidden'
        })
    })

    FullElemPageBackBtn.forEach(function (back) {
        back.addEventListener('click', function () {
            allElemFullPage[back.id].style.display = 'none';
            document.querySelector('.allElement').style.height = 'fit-content';
            document.querySelector('.allElement').style.overflow = 'visible';
        })
    })
}

openFeatures();

// ---------------------------------------------------------------------------------------------------

function todoList() {
    const form = document.querySelector('.addTask form');
    const taskInput = document.querySelector('.addTask form input');
    const taskDetalesInput = document.querySelector('.addTask form textarea');
    const taskCheckBox = document.querySelector('.addTask form .mark-imp #check');
    const allTask = document.querySelector('.allTask');
    let currentTask = []
    if (localStorage.getItem('currentTask')) {
        currentTask = JSON.parse(localStorage.getItem('currentTask'));
    } else {
        console.warn("Task List is empy...");
    }

    function renderTask() {
        localStorage.setItem('currentTask', JSON.stringify(currentTask));

        var sum = '';
        currentTask.forEach(function (elem, indx) {
            sum += `
            <div class="task">
                <h5>${elem.task} 
                    <span class="${elem.imp}">
                        imp
                    </span>
                </h5>
                <button id="${indx}">
                    Mark as Complete
                </button>
            </div>
        `

        })

        allTask.innerHTML = sum
        const markCompleteBtn = document.querySelectorAll('.allTask .task button');
        markCompleteBtn.forEach(function (btn) {
            btn.addEventListener('click', function () {
                currentTask.splice(btn.id, 1);
                renderTask();
            })
        })
    }
    renderTask();

    const markCompleteBtn = document.querySelectorAll('.allTask .task button');


    form.addEventListener('submit', function (e) {
        e.preventDefault();
        if(!taskInput.value == ""){
        currentTask.push({
            task: taskInput.value,
            details: taskDetalesInput.value,
            imp: taskCheckBox.checked
        })
        renderTask();
        taskInput.value = '';
        taskDetalesInput.value = '';
        taskCheckBox.checked = false;}
        else{
            alert("Must Enter Some Task Title...")
        }

    });
}

todoList();

// ----------------------------------------------------------------------------------------------------

function DailyPlanner(params) {
    const day_planner = document.querySelector('.day-planner');
    const clear_Button = document.querySelector('.daily-planner-fullpage .clear button')

    let dayPlannerData = JSON.parse(localStorage.getItem('dayPlannerData')) || {};

    let hours = Array.from({ length: 18 }, (abc, indx) => {
        array = `${6 + indx}:00 - ${7 + indx}:00`;
        return array;
    });

    let wholeDay = '';

    hours.forEach((elem, indx) => {
        let saveData = dayPlannerData[indx] || '';
        wholeDay += `<div class="day-planner-time">
            <p><span> ${elem} </span></p>
            <input id="${indx}" type="text" placeholder="..." value='${saveData}' >
        </div>`
    })

    day_planner.innerHTML = wholeDay;

    const DayPlannerInput = document.querySelectorAll('.day-planner .day-planner-time input');

    DayPlannerInput.forEach((elem) => {
        elem.addEventListener("input", () => {
            dayPlannerData[elem.id] = elem.value;
            localStorage.setItem('dayPlannerData', JSON.stringify(dayPlannerData));
        })
    })

    clear_Button.addEventListener('click', () => {
        localStorage.removeItem('dayPlannerData');
        day_planner.innerHTML = wholeDay;
    })
}

DailyPlanner();
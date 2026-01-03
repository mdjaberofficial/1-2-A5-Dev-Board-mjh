// document.getElementById('theme-selector').addEventListener('click', function(event){
//     event.preventDefault;
//     const body = document.getElementById('theme');
//     body.classList.remove('bg-blue-100');
//     body.classList.add('bg-green-100');
    
// })

document.getElementById('discover-more').addEventListener('click', function(event){
    event.preventDefault;
    window.location.href ="qna.html"
})

document.getElementById('theme-selector').addEventListener('click', function(event) {
    event.preventDefault();
    const colors = [
        "bg-red-100", 
        "bg-blue-100", 
        "bg-green-100", 
        "bg-yellow-100", 
        "bg-purple-100", 
        "bg-pink-100", 
        "bg-orange-100", 
        "bg-teal-100"
    ];
    const randomIndex = Math.floor(Math.random() * colors.length);
    const selectedColor = colors[randomIndex];

    const themeElement = document.getElementById('theme');

    themeElement.className = `min-h-screen ${selectedColor}`; 
});

// Function to set the date
function displayCurrentDate() {
    const dateElement = document.getElementById('current-date-display');
    const date = new Date().toDateString();
    dateElement.innerText = date;
}
displayCurrentDate();


// Clear History Button
document.getElementById('clear-btn').addEventListener('click', function(event){
    event.preventDefault;
    const activityContainer = document.getElementById('activity-container');
    activityContainer.innerHTML ='';
})


// Complete Button -1
document.getElementById('complete-btn-1').addEventListener('click', function (event){
    event.preventDefault;
    const totalTask = convertToNumber('total-task');
    const taskCompleted = convertToNumber('task-completed');
    
    const subtraction = taskCompleted - 1;
    const addition = totalTask + 1;

    setInnerTextByIDandValue('task-completed', subtraction);
    setInnerTextByIDandValue('total-task', addition);

   
    
    const clickedButton = event.target;
    clickedButton.disabled = true;

    
    const timeAtClick = new Date().toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        });

    const activityContainer = document.getElementById('activity-container');
    
    taskName = document.getElementById('taskname-1').innerText;
    const p = document.createElement('p');
    p.innerText =`You have completed ${taskName} at ${timeAtClick}`
    p.classList.add('bg-blue-100', 'rounded-lg', 'p-3','mb-3',)
    
    activityContainer.appendChild(p)
    alert('Board Updated Successfully')
})

// Complete Button -2
document.getElementById('complete-btn-2').addEventListener('click', function (event){
    event.preventDefault;
    const totalTask = convertToNumber('total-task');
    const taskCompleted = convertToNumber('task-completed');
    
    const subtraction = taskCompleted - 1;
    const addition = totalTask + 1;

    setInnerTextByIDandValue('task-completed', subtraction);
    setInnerTextByIDandValue('total-task', addition);

   
    
    const clickedButton = event.target;
    clickedButton.disabled = true;

    
    const timeAtClick = new Date().toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        });

    const activityContainer = document.getElementById('activity-container');
    
    taskName = document.getElementById('taskname-2').innerText;
    const p = document.createElement('p');
    p.innerText =`You have completed ${taskName} at ${timeAtClick}`
    p.classList.add('bg-blue-100', 'rounded-lg', 'p-3','mb-3',)
    
    activityContainer.appendChild(p);
    alert('Board Updated Successfully')
})
// Complete Button -3
document.getElementById('complete-btn-3').addEventListener('click', function (event){
    event.preventDefault;
    const totalTask = convertToNumber('total-task');
    const taskCompleted = convertToNumber('task-completed');
    
    const subtraction = taskCompleted - 1;
    const addition = totalTask + 1;

    setInnerTextByIDandValue('task-completed', subtraction);
    setInnerTextByIDandValue('total-task', addition);

   
    
    const clickedButton = event.target;
    clickedButton.disabled = true;

    
    const timeAtClick = new Date().toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        });

    const activityContainer = document.getElementById('activity-container');
    
    taskName = document.getElementById('taskname-3').innerText;
    const p = document.createElement('p');
    p.innerText =`You have completed ${taskName} at ${timeAtClick}`
    p.classList.add('bg-blue-100', 'rounded-lg', 'p-3','mb-3',)
    
    activityContainer.appendChild(p);
    alert('Board Updated Successfully')
})
// Complete Button -4
document.getElementById('complete-btn-4').addEventListener('click', function (event){
    event.preventDefault;
    const totalTask = convertToNumber('total-task');
    const taskCompleted = convertToNumber('task-completed');
    
    const subtraction = taskCompleted - 1;
    const addition = totalTask + 1;

    setInnerTextByIDandValue('task-completed', subtraction);
    setInnerTextByIDandValue('total-task', addition);

   
    
    const clickedButton = event.target;
    clickedButton.disabled = true;

    
    const timeAtClick = new Date().toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        });

    const activityContainer = document.getElementById('activity-container');
    
    taskName = document.getElementById('taskname-4').innerText;
    const p = document.createElement('p');
    p.innerText =`You have completed ${taskName} at ${timeAtClick}`
    p.classList.add('bg-blue-100', 'rounded-lg', 'p-3','mb-3',);
    
    activityContainer.appendChild(p);
    alert('Board Updated Successfully')
})
// Complete Button -5
document.getElementById('complete-btn-5').addEventListener('click', function (event){
    event.preventDefault;
    const totalTask = convertToNumber('total-task');
    const taskCompleted = convertToNumber('task-completed');
    
    const subtraction = taskCompleted - 1;
    const addition = totalTask + 1;

    setInnerTextByIDandValue('task-completed', subtraction);
    setInnerTextByIDandValue('total-task', addition);

   
    
    const clickedButton = event.target;
    clickedButton.disabled = true;

    
    const timeAtClick = new Date().toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        });

    const activityContainer = document.getElementById('activity-container');
    
    taskName = document.getElementById('taskname-5').innerText;
    const p = document.createElement('p');
    p.innerText =`You have completed ${taskName} at ${timeAtClick}`
    p.classList.add('bg-blue-100', 'rounded-lg', 'p-3','mb-3',)
    
    activityContainer.appendChild(p);
    alert('Board Updated Successfully')
})
// Complete Button -6
document.getElementById('complete-btn-6').addEventListener('click', function (event){
    event.preventDefault;
    const totalTask = convertToNumber('total-task');
    const taskCompleted = convertToNumber('task-completed');
    
    const subtraction = taskCompleted - 1;
    const addition = totalTask + 1;

    setInnerTextByIDandValue('task-completed', subtraction);
    setInnerTextByIDandValue('total-task', addition);

   
    
    const clickedButton = event.target;
    clickedButton.disabled = true;

    
    const timeAtClick = new Date().toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        });

    const activityContainer = document.getElementById('activity-container');
    
    taskName = document.getElementById('taskname-6').innerText;
    const p = document.createElement('p');
    p.innerText =`You have completed ${taskName} at ${timeAtClick}`
    p.classList.add('bg-blue-100', 'rounded-lg', 'p-3','mb-3',)
    
    activityContainer.appendChild(p)
    alert('Board Updated Successfully');
    alert('congrates!!! You have completed all the current task');
})

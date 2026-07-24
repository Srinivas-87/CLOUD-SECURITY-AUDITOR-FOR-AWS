const ctx = document.getElementById('riskChart');

new Chart(ctx, {

type: 'pie',

data: {

labels: [

'High Risk',

'Medium Risk',

'Low Risk'

],

datasets: [{

label: 'Security Findings',

data: [

2,

5,

28

],

backgroundColor: [

'red',

'orange',

'green'

],

borderWidth:1

}]

}

});
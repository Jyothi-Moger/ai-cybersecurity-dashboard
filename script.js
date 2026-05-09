let threatCount = 0;

const activities = [

    {
        message: "Normal Login - Employee from Bangalore",
        threat: false,
        severity: "Low"
    },

    {
        message: "Large File Transfer Detected - 5GB",
        threat: true,
        severity: "High"
    },

    {
        message: "Normal Network Traffic",
        threat: false,
        severity: "Low"
    },

    {
        message: "Midnight Login Attempt from Unknown Location",
        threat: true,
        severity: "Medium"
    },

    {
        message: "Employee Accessed Company Portal",
        threat: false,
        severity: "Low"
    },

    {
        message: "Suspicious Malware Signature Detected",
        threat: true,
        severity: "High"
    }
];

function startMonitoring(){

    const logs = document.getElementById("logs");

    logs.innerHTML = "<h3>Network Activity Logs</h3>";

    let i = 0;

    const interval = setInterval(() => {

        if(i >= activities.length){
            clearInterval(interval);
            return;
        }

        const activity = activities[i];

        const div = document.createElement("div");

        div.classList.add("log");

        if(activity.threat){

            div.classList.add("threat");

            threatCount++;

            document.getElementById("threats").innerText = threatCount;

            div.innerHTML =
            `🚨 THREAT DETECTED: ${activity.message}
            <br><br>
            Threat Severity: 🔴 ${activity.severity}`;

        }else{

            div.classList.add("normal");

            div.innerHTML =
            `✅ SAFE: ${activity.message}
            <br><br>
            Threat Severity: 🟢 ${activity.severity}`;
        }

        logs.appendChild(div);

        i++;

    }, 2000);
}
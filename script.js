function choosePreference(pref) {
    const prompt = document.getElementById('cameraPrompt');
    if (pref === 'exact') {
        prompt.innerText = "You chose exact skin color. Please allow camera to scan your face.";
    } else if (pref === 'lighter') {
        prompt.innerText = "You chose lighter. Please allow camera to scan your face.";
    } else if (pref === 'moreOrange') {
        prompt.innerText = "You chose more orange. Please allow camera to scan your face.";
    }

    startCamera();
}

function startCamera() {
    const video = document.getElementById('video');
    video.style.display = 'block';

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({ video: true })
        .then(function(stream) {
            video.srcObject = stream;
        })
        .catch(function(err) {
            alert("Camera access denied or unavailable.");
        });
    } else {
        alert("Your browser does not support camera access.");
    }

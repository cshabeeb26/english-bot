document.getElementById("submit-btn").addEventListener("click", function() {
    sendToChatGPT();
});

function sendToChatGPT() {
    let inputField = document.getElementById("word-input");
    let value = inputField.value.trim(); // إزالة المسافات الزائدة

    if (value === "") {
        alert("الرجاء إدخال سؤال أولاً.");
        return;
    }

    // عرض رسالة "جاري الرد..." في مكان الرد
    let replyDiv = document.getElementById("reply-content");
    replyDiv.textContent = "جارٍ البحث عن إجابة...";

    let body = {
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: value }],
    };

    // تنبيه: يجب نقل المفتاح إلى الخادم (backend) وليس وضعه هنا!
    let headers = {
        Authorization: "Bearer  " // استبدل بالمفتاح الخاص بك ولكن احذر من كشفه
    };

    axios.post("https://api.openai.com/v1/chat/completions", body, { headers: headers })
        .then((response) => {
            let reply = response.data.choices[0].message.content;
            replyDiv.textContent = reply;
        })
        .catch((error) => {
            console.error(error);
            replyDiv.textContent = "عذراً، حدث خطأ في الاتصال. حاول مرة أخرى لاحقاً.";
        });
}
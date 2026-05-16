// section 1

document.addEventListener('DOMContentLoaded', () => {
    const content = document.querySelector('.hero-content-reveal');
    const card = document.querySelector('.hero-card-reveal');

    // Trigger entrance after short delay
    setTimeout(() => {
        // Content slides in from left
        content.style.opacity = "1";
        content.style.transform = "translateX(0)";
        
        // Card rises from bottom
        card.style.opacity = "1";
        card.style.transform = "translateY(0) scale(1)";
    }, 300);

    // Initial States
    content.style.transform = "translateX(-60px)";
    card.style.transform = "translateY(60px) scale(0.95)";
});


// section 2

const observerOptions = { threshold: 0.2 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const left = entry.target.querySelector('.reveal-content-left');
            const right = entry.target.querySelector('.reveal-content-right');
            if(left) { left.style.opacity = "1"; left.style.transform = "translateX(0)"; }
            if(right) { right.style.opacity = "1"; right.style.transform = "translateX(0)"; }
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal-item').forEach(el => observer.observe(el));

window.addEventListener('scroll', () => {
    const line = document.getElementById('scroll-line');
    const section = document.getElementById('event-structure');
    const rect = section.getBoundingClientRect();
    const winHeight = window.innerHeight;
    
    let progress = ( (rect.top - winHeight) / (rect.height + winHeight) ) * -100;
    progress = Math.max(0, Math.min(100, progress));
    line.style.height = progress + "%";
});


//section 3


const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
    if (entry.isIntersecting) {
        const isLeft = entry.target.classList.contains('reveal-content-left');
        entry.target.style.opacity = "1";
        // Reset transformation
        entry.target.style.transform = "translateX(0)";
    }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal-content-left').forEach(el => {
    el.style.transform = "translateX(-50px)";
    revealObserver.observe(el);
});

document.querySelectorAll('.reveal-content-right').forEach(el => {
    el.style.transform = "translateX(50px)";
    revealObserver.observe(el);
});


// section 4


const setupSmoothReveal = () => {
    const observerOptions = {
        threshold: 0.05,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Slow, staggered delay for a smoother "wave" effect
                setTimeout(() => {
                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translate(0, 0)";
                }, index * 100); 
            } else {
                // Reset positions when scrolling away
                const direction = entry.target.dataset.dir;
                entry.target.style.opacity = "0";
                if(direction === 'left') entry.target.style.transform = "translateX(-80px)";
                if(direction === 'right') entry.target.style.transform = "translateX(80px)";
                if(direction === 'top') entry.target.style.transform = "translateY(-50px)";
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-box').forEach(el => {
        const direction = el.dataset.dir;
        // Initial states
        if(direction === 'left') el.style.transform = "translateX(-80px)";
        if(direction === 'right') el.style.transform = "translateX(80px)";
        if(direction === 'top') el.style.transform = "translateY(-50px)";
        
        observer.observe(el);
    });
};

window.addEventListener('DOMContentLoaded', setupSmoothReveal);


// section 5

const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.remove('opacity-0', 'translate-y-10');
            entry.target.classList.add('opacity-100', 'translate-y-0');
        } else {
            // Allows the effect to repeat smoothly
            entry.target.classList.add('opacity-0', 'translate-y-10');
            entry.target.classList.remove('opacity-100', 'translate-y-0');
        }
    });
}, { threshold: 0.2 });

document.addEventListener('DOMContentLoaded', () => {
    obs.observe(document.querySelector('.final-reveal'));
});



// section 6


const setupBenefitsReveal = () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translate(0, 0)";
                }, index * 100);
            } else {
                const from = entry.target.dataset.from;
                entry.target.style.opacity = "0";
                // Dynamic positioning based on data attribute
                if (from === 'left') entry.target.style.transform = "translateX(-100px)";
                if (from === 'right') entry.target.style.transform = "translateX(100px)";
                if (from === 'top') entry.target.style.transform = "translateY(-100px)";
                if (from === 'bottom') entry.target.style.transform = "translateY(100px)";
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.benefit-reveal').forEach(el => {
        const from = el.dataset.from;
        // Set initial state
        if (from === 'left') el.style.transform = "translateX(-100px)";
        if (from === 'right') el.style.transform = "translateX(100px)";
        if (from === 'top') el.style.transform = "translateY(-100px)";
        if (from === 'bottom') el.style.transform = "translateY(100px)";
        
        observer.observe(el);
    });
};

window.addEventListener('DOMContentLoaded', setupBenefitsReveal);



// section 7


const setupAboutReveal = () => {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -100px 0px"
    };

    const ob1 = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            } else {
                const from = entry.target.dataset.from;
                entry.target.style.opacity = "0";
                // Dynamic positioning
                if (from === 'top') entry.target.style.transform = "translateY(-100px)";
                if (from === 'bottom') entry.target.style.transform = "translateY(100px)";
            }
        });
    }, observerOptions);

    document.querySelectorAll('.about-reveal').forEach(el => {
        const from = el.dataset.from;
        // Set initial state
        if (from === 'top') el.style.transform = "translateY(-100px)";
        if (from === 'bottom') el.style.transform = "translateY(100px)";
        
        ob1.observe(el);
    });
};

window.addEventListener('DOMContentLoaded', setupAboutReveal);


// section 8

const setupWhyReveal = () => {
    const ob2 = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            const animType = entry.target.dataset.anim;
            
            if (entry.isIntersecting) {
                // Smooth staggered delay
                setTimeout(() => {
                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "scale(1) translateY(0)";
                }, index * 150);
            } else {
                entry.target.style.opacity = "0";
                // Reset to initial directional states
                if(animType === 'top') entry.target.style.transform = "scale(0.9) translateY(-60px)";
                if(animType === 'bottom') entry.target.style.transform = "scale(0.9) translateY(60px)";
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.why-reveal').forEach(el => {
        const animType = el.dataset.anim;
        // Set Initial Animation States
        el.style.transform = animType === 'top' ? "translateY(-60px) scale(0.9)" : "translateY(60px) scale(0.9)";
        ob2.observe(el);
    });
};

window.addEventListener('DOMContentLoaded', setupWhyReveal);



// ev attendees section

const evObserverOptions = { threshold: 0.15 };

const evRevealObserver = new IntersectionObserver((evEntries) => {
    evEntries.forEach(evEntry => {
        const evItems = evEntry.target.querySelectorAll('.ev-reveal-box');
        if (evEntry.isIntersecting) {
            evItems.forEach(evItem => {
                evItem.classList.remove('opacity-0');
                const evDirection = evItem.getAttribute('data-ev-dir');
                if (evDirection === 'top') evItem.classList.add('ev-active-y');
                if (evDirection === 'right') evItem.classList.add('ev-active-x');
            });
        } else {
            evItems.forEach(evItem => {
                evItem.classList.add('opacity-0');
                evItem.classList.remove('ev-active-y', 'ev-active-x');
            });
        }
    });
}, evObserverOptions);

evRevealObserver.observe(document.querySelector('#ev-attendees-v2'));



// Payment section and Google Sheet Integration



const scriptURL =
"https://script.google.com/macros/s/AKfycbySGVGfC6rsI1AMuOYiSFeHk8INiqQnj74Wc-NfT852HY1cNlBsqDZwdHoA7pohV7Ug/exec";


const RAZORPAY_KEY = "rzp_live_SZRkYdQMzFlJYX"; // replace with your key

let isProcessing = false;

document.getElementById("payBtn")
.addEventListener("click", async () => {

    if (isProcessing) return;

    isProcessing = true;

    const overlay =
        document.getElementById("successOverlay");

    const loader =
        document.getElementById("paymentLoader");

    const successCard =
        document.getElementById("successCard");

    const statusMessage =
        document.getElementById("statusMessage");

    try {

        const amountText =
            document.getElementById("totalAmount").innerText;

        const amount =
            parseInt(amountText.replace("₹", ""));

        if (!amount || amount <= 0) {

            alert("Please select category and team size");

            isProcessing = false;

            return;

        }

        // SHOW LOADER

        overlay.classList.remove("hidden");

        loader.classList.remove("hidden");

        successCard.classList.add("hidden");

        statusMessage.innerText =
            "Initializing Payment";

        // PREPARE FORM DATA

        const teamSize =
            parseInt(
                document.getElementById("teamSize").value
            );

        const members = [];

        for (let i = 2; i <= teamSize; i++) {

            members.push({

                name:
                    document.getElementById(
                        `memberName${i}`
                    )?.value.trim() || "None",

                email:
                    document.getElementById(
                        `memberEmail${i}`
                    )?.value.trim() || "None",

                phone:
                    document.getElementById(
                        `memberPhone${i}`
                    )?.value.trim() || "None",

                dept:
                    document.getElementById(
                        `memberDept${i}`
                    )?.value.trim() || "None"

            });

        }

        while (members.length < 4) {

            members.push({

                name: "None",
                email: "None",
                phone: "None",
                dept: "None"

            });

        }

        const formData = {

            teamName:
                document.getElementById("teamName").value,

            leaderName:
                document.getElementById("leaderName").value,

            phone:
                document.getElementById("phone").value,

            email:
                document.getElementById("email").value,

            college:
                document.getElementById("college").value,

            dept:
                document.getElementById("dept").value,

            yearOfStudy:
                document.getElementById("yearOfStudy").value,

            city:
                document.getElementById("city").value,

            teamSize: teamSize,

            category:
                document.querySelector(
                    'input[name="category"]:checked'
                ).value,

            projectTitle:
                document.getElementById("projectTitle").value,

            deckLink:
                document.getElementById("deckLink").value,

            demoLink:
                document.getElementById("demoLink").value,

            referralCode:
                document.getElementById("referralCode")?.value || "",

            eventDate:
                document.getElementById("eventDate").value,

            totalAmount: amount,

            members: members

        };

        statusMessage.innerText =
            "Opening Secure Payment";

        // RAZORPAY

        const options = {

            key: RAZORPAY_KEY,

            amount: amount * 100,

            currency: "INR",

            name: "Hackathon Registration",

            description:
                "Event Registration Fee",

            handler: async function (response) {

                try {

                    statusMessage.innerText =
                        "Verifying Payment";

                    // ATTACH PAYMENT DETAILS

                    formData.payment_id =
                        response.razorpay_payment_id;

                    formData.order_id =
                        response.razorpay_order_id;

                    formData.signature =
                        response.razorpay_signature;

                    statusMessage.innerText =
                        "Submitting Registration";

                    const res =
                        await fetch(
                            scriptURL,
                            {

                                method: "POST",

                                body:
                                    JSON.stringify(
                                        formData
                                    )

                            }
                        );

                    const result =
                        await res.json();

                    showSuccess(
                        amount,
                        result.registrationID
                    );

                }

                catch (error) {

                    showFailure(
                        "Submission failed"
                    );

                }

            },

            modal: {

                ondismiss: function () {

                    showFailure(
                        "Payment Cancelled"
                    );

                }

            },

            theme: {

                color: "#000000"

            }

        };

        const rzp =
            new Razorpay(options);

        rzp.on(
            "payment.failed",
            function (response) {

                showFailure(
                    response.error.description
                );

            }
        );

        rzp.open();

    }

    catch (error) {

        showFailure(
            "Something went wrong"
        );

    }

});

function showSuccess(amount, regID) {

    const loader =
        document.getElementById("paymentLoader");

    const successCard =
        document.getElementById("successCard");

    document
    .getElementById("successAmount")
    .innerText = "₹" + amount;

    document
    .getElementById("successID")
    .innerText = regID;

    loader.classList.add(
        "opacity-0",
        "scale-90"
    );

    setTimeout(() => {

        loader.classList.add("hidden");

        successCard.classList.remove(
            "hidden"
        );

        successCard.classList.add(
            "scale-100",
            "opacity-100"
        );

    }, 500);

    isProcessing = false;

}

function showFailure(message) {

    const loader =
        document.getElementById("paymentLoader");

    const successCard =
        document.getElementById("successCard");

    document
    .getElementById("statusMessage")
    .innerText = message;

    loader.classList.add("hidden");

    successCard.classList.remove(
        "hidden"
    );

    successCard.innerHTML = `

        <h2 class="text-3xl font-black text-red-600">
            Payment Failed
        </h2>

        <p class="mt-4 text-gray-600">
            ${message}
        </p>

        <button
            onclick="location.reload()"
            class="mt-8 bg-black text-white px-6 py-3 rounded-xl"
        >
            Try Again
        </button>

    `;

    isProcessing = false;

}
document.addEventListener("DOMContentLoaded", function () {

    const predictBtn = document.getElementById("predictBtn");

    if (predictBtn) {

        predictBtn.addEventListener("click", function () {

            const predictionSection =
                document.getElementById("predictionSection");

            if (predictionSection) {

                predictionSection.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    }

});
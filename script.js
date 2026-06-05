let film = [
    {
        Name: "Canada films",
        Year: "2020"
    },
     {
        Name: "China films",
        Year: "2021"
    },
     {
        Name: "Brazil films",
        Year: "2022"
    },
     {
        Name: "USA films",
        Year: "2023"
    },
     {
        Name: "London films",
        Year: "2024"
    },
     {
        Name: "India films",
        Year: "2025"
    },
     {
        Name: "Australy films",
        Year: "2026"
    },
     {
        Name: "Canada films",
        Year: "2019"
    },

];

function showFilm() {
    let filmes = '';
    for (let i = 0; i < film.length; i++) {
        filmes +=
            `
<div class="col-4 p-3">
    <div class="card shadow-sm border-0 ">
        <div class="card-body d-flex align-items-center gap-3 border border-danger rounded-3">
            
                <h6 class="mb-1 fw-bold text-success">
                    ${film[i].Name}
                </h6>
                <small class="text-muted">
                    <big><b>Year</b></big> ${film[i].Year}
                </small>
            </div>

        </div>
    </div>
</div>
`;
    }
    document.getElementById("film").innerHTML = filmes;
}
showFilm();

function searchPerson() {
    let val = document.getElementById('name').value;
    let res = film.filter((item) => item.Year.toLowerCase().includes(val.toLowerCase())); //[]
    console.log(res);
    if (res.length > 0) {
        let filmes = '';
        for (let i = 0; i < res.length; i++) {
            filmes +=
                `<div class="col-4 p-3">
    <div class="card shadow-sm border-0 ">
        <div class="card-body d-flex align-items-center gap-3 border border-danger rounded-3">
            
                <h6 class="mb-1 fw-bold text-success">
                     ${res[i].Name}
                </h6>
                <small class="text-muted">
                    <big><b>Year</b></big> ${res[i].Year}
                </small>
            </div>

        </div>
    </div>
</div>`
        }
        document.getElementById("film").innerHTML = filmes;
    } else {
        showPeoples();
    }
}

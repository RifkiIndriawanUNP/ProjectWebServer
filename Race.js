var motoGP = [
    {
        circuit: 'Losail',
        location: "Qatar",
        winner: {
            firstName: 'Andrea',
            lastName: 'Dovizioso',
            country: 'Italy'
        },
    },
    {
        circuit: 'Autodromo',
        location: 'Argentina',
        winner: {
            firstName: 'Cal',
            lastName: 'Crutchlow',
            country: 'UK'
        }
    },
    {
        circuit: 'De Jerez',
        location: 'Spain',
        winner: {
            firstName: 'Valentino',
            lastName: 'Rossi',
            country: 'Italy'
        }
    },
    {
        circuit: 'Mugello',
        location: 'Italy',
        winner: {
            firstName: 'Andrea',
            lastName: 'Dovizioso',
            country: 'Italy'
        }
    }
]
const http = require('http');
const port = 8000;

const Race = http.createServer((req, res) => {
    res.writeHead(200)
    if(req.url=='/'){
        res.write("<h1>Welcome to My Rifki's </h1>")
        res.write("<h2>MotoGP Race Page</h2>")
        res.write(JSON.stringify(motoGP), null, 2)

    }
    else if (req.url === '/country') {
    const negara = {};
    motoGP.forEach(data => {
        const country = data.winner.country;
        const name = `${data.winner.firstName} ${data.winner.lastName}`
        const winlocation = `${data.circuit}, ${data.location}` 
        if (!negara[country]) {
            negara[country] = {"winningCircuit" : [], "skor" : 0};
        }
        negara[country]["winningCircuit"].push({
            "name" : name,
            "winLoacation" : winlocation
        });
        negara[country]["skor"]++
    })
    res.write("Sorted by Country\n")
    res.write(JSON.stringify(negara, null, 2));
    }    
    else if (req.url === '/name') {
    // kelompokkan berdasarkan nama pemenang
    const nama = {};
    motoGP.forEach(data => {
        const name = `${data.winner.firstName} ${data.winner.lastName}`
        const country = data.winner.country
        const winlocation = `${data.circuit}, ${data.location}` 
        if (!nama[name]){
            nama[name] ={"country" : country, "winningCircuit" : [], "skor" : 0};
        }
        nama[name]["winningCircuit"].push({
            "winlocation" : winlocation,
        })
        nama[name]["skor"]++
    });
    res.write("Sorted by Name\n")
    res.write(JSON.stringify(nama, null, 2));

    }

    else {
        res.write('<h1>Bad Request</h1>');
    }

  res.end();
});

Race.listen(port, () => {
  console.log(`Server jalan di http://localhost:${port}`);
});
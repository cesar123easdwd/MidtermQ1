const express = require('express');
const cors = require('cors');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.json());


app.get('/readhalls', (req, res) => {
    fs.readFile('venue.json', 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            res.status(500).send('Error reading venue data');
        } else {
            res.json(JSON.parse(data));
        }
    });
});

app.post('/createhall', (req, res) => {
    const hall = req.body;
    fs.readFile('venue.json', 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            res.status(500).send('Error reading venue data');
        } else {            const venue = JSON.parse(data);
            venue.halls.push(hall);
            fs.writeFile('venue.json', JSON.stringify(venue, null, 2), (err) => {
                if (err) {
                    console.error(err);
                    res.status(500).send('Error saving venue data');
                } else {
                    res.status(201).send('Hall created successfully');
                }            
            });
        }
    });
});

app.put('/updatehalls/:id', (req, res) => {
    const hallIndex = parseInt(req.params.id, 10);
    const updatedHall = req.body;
    fs.readFile('venue.json', 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            res.status(500).send('Error reading venue data');
        } else {
            const venue = JSON.parse(data);
            venue.halls[hallIndex] = updatedHall;
            fs.writeFile('venue.json', JSON.stringify(venue, null, 2), (err) => {
                if (err) {
                    console.error(err);
                    res.status(500).send('Error saving venue data');
                } else {
                    res.send('Hall updated successfully');
                }
            });
        }
    });
});

app.delete('/deletehalls/:id', (req, res) => {
    const hallIndex = parseInt(req.params.id, 10);
    fs.readFile('venue.json', 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            res.status(500).send('Error reading venue data');
        } else {
            const venue = JSON.parse(data);
            if (hallIndex >= 0 && hallIndex < venue.halls.length) {
                venue.halls.splice(hallIndex, 1);
                fs.writeFile('venue.json', JSON.stringify(venue, null, 2), (err) => {
                    if (err) {
                        console.error(err);
                        res.status(500).send('Error saving venue data');
                    } else {
                        res.send('Hall deleted successfully');
                    }
                });
            } else {
                res.status(404).send('Hall not found');
            }
        }
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

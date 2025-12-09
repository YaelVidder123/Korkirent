import { getRents, addRents, deleteRent, updateRent, getRentById, getactiverent, getRentByEmail, getSumOfRent,getoldrent } from '../service/rent.js'; // הוסף את updateClient

export class Rent {
    getAll = async (req, res) => {
        try {
            let rents = await getRents();
            //console.log(rents)
            res.send(rents);

        } catch (error) {
            console.error('there was an error:', error.message);
            res.status(500).send(error.message);

        }

    };
    getrentalsActive = async (req, res) => {
        try {
            let rents = await getactiverent();
            //console.log(rents)
            res.send(rents);

        } catch (error) {
            console.error('there was an error:', error.message);
            res.status(500).send(error.message);

        }

    };
    getrentalsOld = async (req, res) => {
        try {
            let rents = await getoldrent();
            //console.log(rents)
            res.send(rents);

        } catch (error) {
            console.error('there was an error:', error.message);
            res.status(500).send(error.message);

        }

    };
    getById = async (req, res) => {
        try {
            const id_rent = req.params.id_rent;
            let r = await getRentById(id_rent);
            if (r.length === 0) {
                return res.status(404).send("rent not found");
            }

            res.send(r);

        } catch (error) {
            console.error('There was an error:', error.message);
            res.status(500).send(error.message);
        }
    };
    getSum = async (req, res) => {
        try {
            let r = await getSumOfRent();

            res.send(r);

        } catch (error) {
            console.error('There was an error:', error.message);
            res.status(500).send(error.message);
        }
    };

    getByEmail = async (req, res) => {
        try {
            const id_rent = req.params.email;
            let r = await getRentByEmail(id_rent);

            res.send(r);

        } catch (error) {
            console.error('There was an error:', error.message);
            res.status(500).send(error.message);
        }
    };

    add = async (req, res) => {

        try {
            let newRent = req.body; // Corrected variable name
            // console.log("**************")
            //console.log(newRent); // Corrected variable name
            // console.log("**************")
            // add validate
            let rents = await addRents(newRent); // Corrected variable name
            //console.log(rents);
            res.send(rents);

        } catch (error) {
            console.log('there was an error:', error.message);
            res.status(500).send(error.message);

        }
    };


    delete = async (req, res) => {
        try {
            let id_rent = req.params.id_rent;
            let rent = await deleteRent(id_rent);
            res.send(id_rent);
        } catch (error) {
            console.log('there was an error:', error.message);
            res.status(500).send(error.message);

        }
    }

    update = async (req, res) => {
        try {
            const id_rent = req.params.id_rent; // נניח שהדוא"ל הוא חלק מהנתונים לעדכון
            const updatedData = req.body; // הנתונים החדשים לעדכון
            const rent = await updateRent(id_rent, updatedData);
            res.send(rent);
        } catch (error) {
            console.error('there was an error:', error.message);
            res.status(500).send(error.message);
        }
    }
}



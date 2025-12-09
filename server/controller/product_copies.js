import { getPcopys, addPcopys, deletePcopy, updatePcopy, getPcopysById ,getPcopysByIdCopy} from '../service/product_copies.js'; // הוסף את updateClient

export class Pcopy {
    getAll = async (req, res) => {
        try {
            let pcopys = await getPcopys();
            //console.log(clients)
            res.send(pcopys);

        } catch (error) {
            console.error('there was an error:', error.message);
            res.status(500).send(error.message);

        }

    };

    getById = async (req, res) => {
        try {
            const id_Prod = req.params.id_Prod;
            let p = await getPcopysById(id_Prod);

            res.send(p);

        } catch (error) {
            console.error('There was an error:', error.message);
            res.status(500).send(error.message);
        }
    };

    getByIdCopy = async (req, res) => {
        try {
            const id_copy = req.params.id_copy;
            let p = await getPcopysByIdCopy(id_copy);

            res.send(p);

        } catch (error) {
            console.error('There was an error:', error.message);
            res.status(500).send(error.message);
        }
    };

    add = async (req, res) => {

        try {
            let newPcopy = req.body;
            console.log("666666666666")
            console.log(newPcopy)// Corrected variable name
            let pcopys = await addPcopys(newPcopy); // Corrected variable name
            console.log("hadasa")
            console.log(pcopys)
            res.send(pcopys);


        } catch (error) {
            console.log('there was an error:', error.message);
            res.status(500).send(error.message);

        }
    };

    delete = async (req, res) => {
        try {
            let id_copy = req.params.id_copy;
            let pcopy = await deletePcopy(id_copy);
            res.send(pcopy);
        } catch (error) {
            console.log('there was an error:', error.message);
            res.status(500).send(error.message);

        }
    }

    update = async (req, res) => {
        try {
            const id_copy = req.params.id_copy; // נניח שהדוא"ל הוא חלק מהנתונים לעדכון
            const updatedData = req.body; // הנתונים החדשים לעדכון
            const pcopy = await updatePcopy(id_copy, updatedData);
            res.send(pcopy);
        } catch (error) {
            console.error('there was an error:', error.message);
            res.status(500).send(error.message);
        }
    }
}


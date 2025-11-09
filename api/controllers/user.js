import { db } from '../db.js';

export const getUsers = (_, res) => {
    const q = 'SELECT * FROM usuarios';

    db.query(q, (err, data) => {
        if (err) return res.status(500).json(err);

        return res.status(200).json(data);
    });
};

export const addUser = (req, res) => {
    const q = 'INSERT INTO usuarios (`nome`, `email`, `fone`, `data_nascimento`) VALUES (?)';

    const values = [
        req.body.nome,
        req.body.email,
        req.body.fone,
        req.body.data_nascimento,
    ];

    db.query(q, [values], (err) => {
        if (err) return res.status(500).json(err);
        
        return res.status(200).json('Usuário adicionado com sucesso.');
    });
};

export const updateUser = (req, res) => {
    const userId = req.params.id;
    const q = 'UPDATE usuarios SET `nome` = ?, `email` = ?, `fone` = ?, `data_nascimento` = ? WHERE id = ?';

    const values = [
        req.body.nome, 
        req.body.email,
        req.body.fone,
        req.body.data_nascimento,
    ];

    db.query(q, [...values, userId], (err) => {
        if (err) return res.status(500).json(err);
        
        return res.status(200).json('Usuário atualizado com sucesso.');
    });
};

export const deleteUser = (req, res) => {
    const userId = req.params.id;
    const q = 'DELETE FROM usuarios WHERE id = ?';

    db.query(q, [userId], (err) => {
        if (err) return res.status(500).json(err);

        return res.status(200).json('Usuário deletado com sucesso.');
    });
}
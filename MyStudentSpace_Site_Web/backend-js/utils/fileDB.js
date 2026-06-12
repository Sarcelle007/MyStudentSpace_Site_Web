const fs = require('fs').promises;
const path = require('path');

const DATA_PATH = path.join(__dirname, '../data');

async function readDB(fileName) {
    try {
        const filePath = path.join(DATA_PATH, `${fileName}.json`);
        const data = await fs.readFile(filePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error(`Erreur lecture ${fileName}:`, error);
        return [];
    }
}

async function writeDB(fileName, data) {
    try {
        const filePath = path.join(DATA_PATH, `${fileName}.json`);
        await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
        return true;
    } catch (error) {
        console.error(`Erreur écriture ${fileName}:`, error);
        return false;
    }
}

async function findById(fileName, id) {
    const data = await readDB(fileName);
    return data.find(item => item.id === parseInt(id));
}

async function findOne(fileName, condition) {
    const data = await readDB(fileName);
    return data.find(condition);
}

async function findMany(fileName, condition) {
    const data = await readDB(fileName);
    return data.filter(condition);
}

async function insertOne(fileName, item) {
    const data = await readDB(fileName);
    const newId = data.length > 0 ? Math.max(...data.map(i => i.id)) + 1 : 1;
    const newItem = { id: newId, ...item };
    data.push(newItem);
    await writeDB(fileName, data);
    return newItem;
}

async function updateOne(fileName, id, updates) {
    const data = await readDB(fileName);
    const index = data.findIndex(item => item.id === parseInt(id));
    if (index === -1) return null;
    data[index] = { ...data[index], ...updates };
    await writeDB(fileName, data);
    return data[index];
}

async function deleteOne(fileName, id) {
    const data = await readDB(fileName);
    const index = data.findIndex(item => item.id === parseInt(id));
    if (index === -1) return false;
    data.splice(index, 1);
    await writeDB(fileName, data);
    return true;
}

module.exports = {
    readDB,
    writeDB,
    findById,
    findOne,
    findMany,
    insertOne,
    updateOne,
    deleteOne
};
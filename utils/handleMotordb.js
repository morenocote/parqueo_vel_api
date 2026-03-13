const MOTORDB = process.env.MOTORDB;

const getProperties = () => {
    const data = {
        nosql:{
            id:'_id'
        },
        mysql:{
            id:'id'
        }
    };
    return data[MOTORDB];
}

module.exports = getProperties;
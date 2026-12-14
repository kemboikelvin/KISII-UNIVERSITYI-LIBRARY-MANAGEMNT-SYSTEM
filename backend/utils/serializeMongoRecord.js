const serializeMongoRecord = (record) => {
    const data = typeof record.toObject === 'function' ? record.toObject() : record;
    const { _id, ...fields } = data;
    const serialized = { id: String(_id), ...fields };
    if (typeof fields.fname === 'string' || typeof fields.lname === 'string') {
        serialized.fullName = [fields.fname, fields.lname].filter(Boolean).join(' ').trim();
    }
    if (fields.status === 'ACTIVE') serialized.isActive = true;
    if (fields.status === 'DEACTIVATED') serialized.isActive = false;
    return serialized;
};

module.exports = serializeMongoRecord;

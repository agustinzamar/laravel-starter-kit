export const hasPermission = (user, validPermissions = []) => {
    if (!user) {
        return false;
    }

    if (!Array.isArray(validPermissions)) {
        validPermissions = [validPermissions];
    }

    if (validPermissions.length === 0) {
        return true;
    }

    let allows = false;

    for (const permission of validPermissions) {
        if (user.permissions.map((x) => x.name).includes(permission)) {
            allows = true;
        }
    }

    return allows;
};

import {
    registerDecorator,
    ValidationArguments,
    ValidationOptions,
} from "class-validator";

export function IsRealDateString(validationOptions?: ValidationOptions) {
    return function (object: Object, propertyName: string) {
        registerDecorator({
            name: "IsRealDateString",
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            validator: {
                validate(value: unknown, args: ValidationArguments) {
                    if (typeof value !== "string") {
                        return false;
                    }

                    // Verifica el patrón "YYYY-MM-DD"
                    const regex = /^\d{4}-\d{2}-\d{2}$/;
                    if (!regex.test(value)) {
                        return false;
                    }

                    const [year, month, day] = value.split("-").map(Number);
                    const date = new Date(year, month - 1, day);

                    return (
                        date.getFullYear() === year &&
                        date.getMonth() === month - 1 &&
                        date.getDate() === day
                    );
                },
                defaultMessage(args: ValidationArguments) {
                    return "Date must be a valid date in the format YYYY-MM-DD";
                },
            },
        });
    };
}
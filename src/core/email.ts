import {ValidationError} from './validationError';

export class Email {
    private constructor(private address: string) {
       
    }

    static create(address: string) {
        this.ensureIsValidEmail(address);
        return new Email(address);
    }

    private static ensureIsValidEmail(address: string) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regex.test(address)) {
            throw new Error('Invalid email format');
        }
        return true
    }

    toString() {
        return this.address;
    }

    isEqual(other: Email) {
        return this.address === other.address;
    }
}
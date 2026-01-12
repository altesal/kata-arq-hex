import {Email} from '../../../core/email';

describe('The email', () => {
    it('creates an email for a user', () => {
        const address = "example@example.com"
        const email = Email.create(address)
        expect(email.toString()).toEqual(address);
    });

    it('Lanzar excepción si el formato del email es inválido', () => {
        expect(() => {
            Email.create('invalid');
        }).toThrow('Invalid email format');
    });

    it('COnsidear 2 emails iguales error', () => {
        const aEmail = Email.create('example@example.com');
        const otherEmail = Email.create('example@example.com');
        
        expect(aEmail.isEqual(otherEmail)).toBe(true);
    });
    
    it('Diferenciar entre 2 emails con diferentes direcciones', () => {
        const aEmail = Email.create('example@example.com');
        const otherEmail = Email.create('anotherexample@example.com');
        
        expect(aEmail.isEqual(otherEmail)).toBe(false);
    });

});
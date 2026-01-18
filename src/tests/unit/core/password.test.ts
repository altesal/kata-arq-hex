import { ValidationError } from "../../../core/validationError";

class Password {
    constructor(private plainText: string) {}

    //Creamos un constructor con nombre y lógica   
    static createFromPlainText(plainText: string): Password {
        if (!this.hasSixCharacterOrMore(plainText)) {
            throw new ValidationError('Password is too short');
        }
        if (!this.hasNumber(plainText)) {
            throw new ValidationError('Password not contain numbers');
        }
        if(!this.containLowerCase(plainText)){
            throw new ValidationError('Password is missing lower case letters');
        }
        if(!this.containUpperCase(plainText)){
            throw new ValidationError('Password is missing upper case letters');
        }
        if(!this.containUnderScore(plainText)){
            throw new ValidationError('Password is missing an underscore');
        }
        return new Password(plainText);
    }

    private static hasSixCharacterOrMore(plainText: string): boolean {
        return plainText.length >6;
    }

    private static hasNumber(plainText: string): boolean {
        
        return /\d/.test(plainText);
    }
    
    private static containLowerCase(plainText: string): boolean {
        
        return /[a-z]/.test(plainText);
    }
     private static containUpperCase(plainText: string): boolean {
        
        return /[A-Z]/.test(plainText);
    }
     private static containUnderScore(plainText: string): boolean {
        
        return plainText.includes('_');
    }
}

describe('The Password', () =>{
    it('Creates  a password then the given value meets the requirements for a strong password', ()=> {
       
        expect(Password.createFromPlainText('SecurePass123_')).toBeInstanceOf(Password);
    });

   it('Password con 6 caracteres o más', ()=> {
        expect(() => {
            Password.createFromPlainText('SP1_')
        }).toThrow('Password is too short');
    });

   it('Password not contain numbers', ()=> {
        expect(() => {
            Password.createFromPlainText('SecurePassasd_')
        }).toThrow('Password not contain numbers');
    });
   
   it('Password fails when the password is missing a lowerCase', ()=> {
        expect(() => {
            Password.createFromPlainText('SECUREPASS123_')
        }).toThrow('Password is missing lower case letters');
    });
    it('Password fails when the password is missing a uperCase', ()=> {
        expect(() => {
            Password.createFromPlainText('securepass123_')
        }).toThrow('Password is missing upper case letters');
    });
     it('Password fails when the password is missing an underscore', ()=> {
        expect(() => {
            Password.createFromPlainText('SecurePass123')
        }).toThrow('Password is missing an underscore');
    });
});
class cliente {
    #id;
    #nome;
    #cpf;
    #email;
    #telefone;
    #endereco;

    constructor(nome, cpf, email, telefone, endereco, id = null) {
        this.#id = id;
        this.#nome = nome;
        this.#cpf = cpf;
        this.#email = email;
        this.#telefone = telefone;
        this.#endereco = endereco;
    }

    get id() {
        return this.#id;
    }  

    get nome() {
        return this.#nome;
    }

    get cpf() {
        return this.#cpf;
    }

    get email() {
        return this.#email;
    }

    get telefone() {
        return this.#telefone;
    }

    get endereco() {
        return this.#endereco;
    }

}

export default cliente;
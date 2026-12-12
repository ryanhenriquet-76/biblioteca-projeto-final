class editora {
    #id;
    #nome;
    #cnpj;
    #telefone;
    #cidade;

    constructor(nome, cnpj, telefone, cidade, id = null) {
        this.#id = id;
        this.#nome = nome;
        this.#cnpj = cnpj;
        this.#telefone = telefone;
        this.#cidade = cidade;
    }

    get id() {
        return this.#id;
    }

    get nome() {
        return this.#nome;
    }

    get cnpj() {
        return this.#cnpj;
    }

    get telefone() {
        return this.#telefone;
    }

    get cidade() {
        return this.#cidade;
    }
}

export default editora;
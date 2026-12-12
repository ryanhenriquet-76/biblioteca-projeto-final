class autor{
    #id;
    #nome;
    #nacionalidade;
    #dataNascimento;

    constructor(nome, nacionalidade, dataNascimento, id = null) {
        this.#id = id;
        this.#nome = nome;
        this.#nacionalidade = nacionalidade;
        this.#dataNascimento = dataNascimento;
    }

    get id() {
        return this.#id;
    }  

    get nome() {
        return this.#nome;
    }

    get nacionalidade() {
        return this.#nacionalidade;
    }

    get dataNascimento() {
        return this.#dataNascimento;
    }
}

export default autor;
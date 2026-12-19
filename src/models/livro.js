class livro {
    #id;
    #titulo;
    #isbn;
    #anoPublicacao;
    #genero;
    #quantidade;
    #autorId;
    #editoraId;
constructor(titulo, isbn, anoPublicacao, genero, quantidade, autorId, editoraId, id = null) {
    this.#id = id;
    this.#titulo = titulo;
    this.#isbn = isbn;
    this.#anoPublicacao = anoPublicacao;
    this.#genero = genero;
    this.#quantidade = quantidade;
    this.#autorId = autorId;
    this.#editoraId = editoraId;
}   

get id() {
    return this.#id;
} 

get titulo() {
    return this.#titulo;
}

get isbn() {
    return this.#isbn;
}

get anoPublicacao() {
    return this.#anoPublicacao;
}

get genero() {
    return this.#genero;
}

get quantidade() {
    return this.#quantidade;
}

get autorId() {
    return this.#autorId;
}

get editoraId() {
    return this.#editoraId;
}
}
export default livro;
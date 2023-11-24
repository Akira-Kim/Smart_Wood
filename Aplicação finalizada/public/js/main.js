class ProblemaCorte {

    constructor() {
        this.placa = {
            comprimento: 0,
            largura: 0
        }
        this.moldes = []
    }

    inserirMolde(comprimento, largura, quantidade) {
        this.moldes.push({
            comprimento: comprimento,
            largura: largura,
            quantidade: quantidade
        });
    }

    removerMolde(index) {
        this.moldes.splice(index, 1);
    }

}

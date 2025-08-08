import { useState } from 'react'
import { Cliente } from './models/Cliente.ts';
import { Cachorro } from './models/Cachorro.ts';
import { Gato } from './models/Gato.ts';
import { Peixe } from './models/Peixe.ts';

function App() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [nomeCliente, setNomeCliente] = useState('');
  const [idadeCliente, setIdadeCliente] = useState(0);
  const [endereco, setEndereco] = useState('');
  const [cpf, setCPF] = useState('');

  const [nomeAnimal, setNomeAnimal] = useState('');
  const [idadeAnimal, setIdadeAnimal] = useState(0);
  const [pesoAnimal, setPesoAnimal] = useState(0);
  const [tutor, setTutor] = useState<Cliente|null>(null);

  const [tipoAnimal, setTipoAnimal] = useState('');
  const [racaGato, setRacaGato] = useState('');
  const [pelagemGato, setPelagemGato] = useState('');
  const [tipoAguaPeixe, setTipoAguaPeixe] = useState('');
  const [tamanhoAquarioPeixe, setTamanhoAquarioPeixe] = useState(0);
  const [racaCachorro, setRacaCachorro] = useState('');
  const [porteCachorro, setPorteCachorro] = useState('');

  const [cachorros, setCachorros] = useState<Cachorro[]>([]);
  const [gatos, setGatos] = useState<Gato[]>([]);
  const [peixes, setPeixes] = useState<Peixe[]>([]);

  return (
    <>
      <h2>Cadastro de Cliente:</h2>
      <label>Nome:</label> <input type='text' onChange={e => {setNomeCliente(e.target.value)}}></input> <br />
      <label>Idade:</label> <input type='number' onChange={e => {setIdadeCliente(Number(e.target.value))}}></input> <br />
      <label>Endereço:</label> <input type='text' onChange={e => {setEndereco(e.target.value)}}></input> <br />
      <label>CPF:</label> <input type='text' onChange={e => {setCPF(e.target.value)}}></input> <br />
      <button onClick={() => {
        const novoCliente = new Cliente(nomeCliente, idadeCliente, endereco, cpf);
        setClientes([...clientes, novoCliente]);
      }}>Cadastrar Cliente</button>
      <hr></hr>
      <h2>Cadastro de Pet:</h2>
      <label>Nome do Pet:</label> <input type='text' onChange={e => {setNomeAnimal(e.target.value)}}></input> <br />
      <label>Idade do Pet:</label> <input type='number' onChange={e => {setIdadeAnimal(Number(e.target.value))}}></input> <br />
      <label>Peso do Pet:</label> <input type='number' onChange={e => {setPesoAnimal(Number(e.target.value))}}></input> <br />
      <label>Selecionar Tutor:</label>
      <select onChange={(e) => {
        const clienteSelecionado = clientes.find(cliente => cliente.getNome() === e.target.value);
        setTutor(clienteSelecionado || null);
      }}>
        <option value="">Selecione o tutor</option>
        {clientes.map(cliente => (
          <option key={cliente.getCPF()} value={cliente.getNome()}>
            {cliente.getNome()}
          </option>
        ))}
      </select>
      <br />
      <label>Animal:</label>
      <select onChange={e => setTipoAnimal(e.target.value)} value={tipoAnimal}>
        <option value="">Selecione o tipo</option>
        <option value="cachorro">Cachorro</option>
        <option value="gato">Gato</option>
        <option value="peixe">Peixe</option>
      </select>
      <br />

      {/* Campos específicos para Cachorro */}
      {tipoAnimal === 'cachorro' && (
        <>
          <label>Raça do Cachorro:</label>
          <input type="text" onChange={e => setRacaCachorro(e.target.value)} />
          <br />
          <label>Porte do Cachorro:</label>
          <input type="text" onChange={e => setPorteCachorro(e.target.value)} />
          <br />
        </>
      )}

       {/* Campos específicos para Gato */}
      {tipoAnimal === 'gato' && (
        <>
          <label>Raça do Gato:</label>
          <input type="text" onChange={e => setRacaGato(e.target.value)} />
          <br />
          <label>Pelagem do Gato:</label>
          <input type="text" onChange={e => setPelagemGato(e.target.value)} />
          <br />
        </>
      )}

      {/* Campos específicos para Peixe */}
      {tipoAnimal === 'peixe' && (
        <>
          <label>Tipo de Água do Peixe:</label>
          <input type="text" onChange={e => setTipoAguaPeixe(e.target.value)} />
          <br />
          <label>Tamanho do Aquário:</label>
          <input type="number" onChange={e => setTamanhoAquarioPeixe(Number(e.target.value))} />
          <br />
        </>
      )}

      <hr />
    </>
  )
}

export default App

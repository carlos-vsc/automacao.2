import {test, expect, TestInfo} from '@playwright/test'
import { ADMIN, KathflixApi } from '../api_helper/kathflix_api.ts'
import { LoginPage } from '../pages/login_page.ts'
import { HomePage } from '../pages/home_page.ts'
import { filme } from '../teste-data-admin/filmes.ts'
import { CatalogoPage } from '../pages/catalogo.page.ts'

const SENHA_USUARIO_TESTE = 'Senha123'

// Apenas os cenários listados aqui (pelo nome do teste) precisam de um usuário criado pela API.
const CENARIOS_COM_USUARIOS = ['login com sucesso', 'acessar perfil']

let loginPage: LoginPage
let homePage: HomePage
const api = new KathflixApi()
let prefixo: string
let createUser: string
let movieid: number

function precisaDeUsuario(testInfo: TestInfo) : boolean {
    return CENARIOS_COM_USUARIOS.some((nome) => testInfo.title.includes(nome))

}

test.beforeAll(async () => {
    await api.loginAdmin()
    const movie = await api.criarTitulo(filme)
    movieid = movie.id

})

test.afterAll(async () => {
    await api.removerTitulo(movieid)
   
})

test.beforeEach(async ({ page }, testInfo) => {
    loginPage = new LoginPage(page)
    homePage = new HomePage(page)

    if (precisaDeUsuario(testInfo)) {
        prefixo = `autologin-${Date.now()}-${testInfo.workerIndex}-`
        createUser = await api.criarUsuario(prefixo, SENHA_USUARIO_TESTE)
        await console.log(`Usuário criado: ${createUser}`)
    }

    await loginPage.acessarSite()


})

test.afterEach(async ({page}, testInfo) => {
    if (precisaDeUsuario(testInfo)) {
        await api.limparPorPrefixo(prefixo)  
    }
})

test ('login com sucesso', async ({ page }) => {
    //ACT
    await loginPage.login(createUser, SENHA_USUARIO_TESTE)
    //ASSERT
    await console.log(page.url())
    await expect(page).toHaveURL(/home.html/)
    await expect(homePage.username).toHaveText('Usuário Automacao')
})

test ('login com senha inválida', async ({ page }) => {
    await loginPage.login(ADMIN.email, 'senhaerrada')
    await expect(loginPage.error).toHaveText('E-mail ou senha inválidos')
})

test ('acessar perfil', async ({ page }) => {
    await loginPage.login(createUser, SENHA_USUARIO_TESTE)
    await expect(page).toHaveURL(/home.html/)
    await expect(homePage.profile).toBeVisible()
    await homePage.acessarPerfil()
    await expect(page).toHaveURL(/profile.html/)
    
})

test ('verificar se o filme cadastrado na API aparece no catálogo', async ({ page }) => {
    await api.loginAdmin()
    const movie = await api.criarTitulo(filme)
    await loginPage.login(ADMIN.email, ADMIN.password)
    await expect(page).toHaveURL(/home.html/) 
    await page.goto('http://localhost:3000/catalogo.html')
    const catalogoPage = new CatalogoPage(page)
    await catalogoPage.buscarFilme()
    await expect(catalogoPage.favoriteButton).toBeVisible()
    await api.removerTitulo(movie.id)


})

test ('validar se os dados apresentados estão corretos', async ({ page }) => {
    await api.loginAdmin()
    const movie = await api.criarTitulo(filme)
    await loginPage.login(ADMIN.email, ADMIN.password)
    await expect(page).toHaveURL(/home.html/)
    await page.goto('http://localhost:3000/catalogo.html')
    const catalogoPage = new CatalogoPage(page)
    await catalogoPage.buscarFilme()
    await expect(catalogoPage.favoriteButton).toBeVisible()
    await catalogoPage.favoriteButton.click()
    await page.goto('http://localhost:3000/favoritos.html')
    await expect(page.getByTestId('favorite-title')).toHaveText(filme.title)
    await expect(page.getByTestId('favorite-year')).toHaveText(filme.year.toString())
    await expect(page.getByTestId('favorite-genre')).toHaveText(filme.genre)
    await api.removerTitulo(movie.id)
    
    
})

